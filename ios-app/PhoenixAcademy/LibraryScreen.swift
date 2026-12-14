import SwiftUI
import WebKit

/// The library page, with a friendly message when there is no internet.
struct LibraryScreen: View {
    @StateObject private var model = LibraryModel()

    var body: some View {
        ZStack {
            LibraryWebView(model: model)
            if model.offline {
                VStack(spacing: 16) {
                    Image(systemName: "wifi.slash")
                        .font(.system(size: 40, weight: .semibold))
                        .foregroundColor(Color(red: 0.078, green: 0.145, blue: 0.290))
                    Text("No internet connection\nلا يوجد اتصال بالإنترنت")
                        .font(.headline)
                        .multilineTextAlignment(.center)
                        .foregroundColor(Color(red: 0.078, green: 0.145, blue: 0.290))
                    Button("Try again · حاول مجددًا") { model.retry() }
                        .buttonStyle(.borderedProminent)
                        .tint(Color(red: 0.078, green: 0.145, blue: 0.290))
                }
                .padding(24)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(Color("LaunchBg"))
            }
        }
    }
}

final class LibraryModel: ObservableObject {
    @Published var offline = false
    weak var webView: WKWebView?

    func retry() {
        offline = false
        if let web = webView {
            if web.url == nil { web.load(URLRequest(url: Site.home)) } else { web.reload() }
        }
    }
}

struct LibraryWebView: UIViewRepresentable {
    let model: LibraryModel

    func makeCoordinator() -> Coordinator { Coordinator(model: model) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        // The default store keeps sign-in and progress between launches ("stay signed in").
        config.websiteDataStore = .default()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.allowsPictureInPictureMediaPlayback = true
        config.applicationNameForUserAgent = "PhoenixAcademyApp/1.0"

        let web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = context.coordinator
        web.uiDelegate = context.coordinator
        web.allowsBackForwardNavigationGestures = true // swipe from the edge to go back
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.965, green: 0.969, blue: 0.976, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .automatic

        let refresh = UIRefreshControl()
        refresh.addTarget(context.coordinator, action: #selector(Coordinator.pulledToRefresh(_:)), for: .valueChanged)
        web.scrollView.refreshControl = refresh

        model.webView = web
        web.load(URLRequest(url: Site.home))
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        let model: LibraryModel
        init(model: LibraryModel) { self.model = model }

        @objc func pulledToRefresh(_ sender: UIRefreshControl) {
            model.webView?.reload()
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) { sender.endRefreshing() }
        }

        // Library pages stay in the app; other websites open in Safari. Embedded players (YouTube, TikTok) are
        // frames inside the page, so they are allowed.
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = action.request.url else { return decisionHandler(.cancel) }
            let mainFrame = action.targetFrame?.isMainFrame ?? true
            if !mainFrame || Site.isLibrary(url) || url.scheme == "about" || url.scheme == "blob" || url.scheme == "data" {
                return decisionHandler(.allow)
            }
            if ["http", "https", "mailto", "tel"].contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
            }
            decisionHandler(.cancel)
        }

        // Links that ask for a new window: library pages open here, the rest in Safari.
        func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                     for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = action.request.url {
                if Site.isLibrary(url) { webView.load(URLRequest(url: url)) } else { UIApplication.shared.open(url) }
            }
            return nil
        }

        // Camera and microphone for retelling recordings: only the library may ask; iOS shows its own prompt.
        @available(iOS 15.0, *)
        func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                     initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType,
                     decisionHandler: @escaping (WKPermissionDecision) -> Void) {
            decisionHandler(origin.protocol == "https" && origin.host.lowercased() == Site.host ? .grant : .deny)
        }

        // alert() / confirm() from the page.
        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
            present(UIAlertController(title: nil, message: message, preferredStyle: .alert), actions: [
                UIAlertAction(title: "OK", style: .default) { _ in completionHandler() },
            ], fallback: completionHandler)
        }

        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
            present(UIAlertController(title: nil, message: message, preferredStyle: .alert), actions: [
                UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) },
                UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) },
            ], fallback: { completionHandler(false) })
        }

        private func present(_ alert: UIAlertController, actions: [UIAlertAction], fallback: @escaping () -> Void) {
            actions.forEach(alert.addAction)
            let root = UIApplication.shared.connectedScenes
                .compactMap { ($0 as? UIWindowScene)?.keyWindow?.rootViewController }.first
            var top = root
            while let next = top?.presentedViewController { top = next }
            guard let top else { return fallback() }
            top.present(alert, animated: true)
        }

        // No internet: show the message instead of a blank page.
        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            showOfflineIfNeeded(error)
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            showOfflineIfNeeded(error)
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            DispatchQueue.main.async { self.model.offline = false }
        }

        // iOS can stop a page in the background to save memory: load it again instead of showing white.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.reload()
        }

        private func showOfflineIfNeeded(_ error: Error) {
            let e = error as NSError
            if e.domain == NSURLErrorDomain && e.code == NSURLErrorCancelled { return }
            if e.domain == "WebKitErrorDomain" && e.code == 102 { return } // frame load interrupted (e.g. opened in Safari)
            DispatchQueue.main.async { self.model.offline = true }
        }
    }
}
