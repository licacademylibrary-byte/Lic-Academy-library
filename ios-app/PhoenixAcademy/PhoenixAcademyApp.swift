import SwiftUI

/// Phoenix Academy for iPhone and iPad: the live library website in its own app window.
/// Stories, quizzes and fixes published to the website appear here straight away.
@main
struct PhoenixAcademyApp: App {
    var body: some Scene {
        WindowGroup {
            LibraryScreen()
                .ignoresSafeArea(.container, edges: .bottom)
                .background(Color("LaunchBg").ignoresSafeArea())
        }
    }
}

enum Site {
    static let home = URL(string: "https://libraryphonix-byte.github.io/Phonix-library/")!
    static let host = "libraryphonix-byte.github.io"
    static let pathPrefix = "/Phonix-library"

    /// Pages of the library itself (everything else opens in Safari).
    static func isLibrary(_ url: URL?) -> Bool {
        guard let url, url.scheme == "https", url.host?.lowercased() == host else { return false }
        return url.path.hasPrefix(pathPrefix)
    }
}
