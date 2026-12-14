# Phoenix Academy for iPhone and iPad

The app opens the live library website (https://libraryphonix-byte.github.io/Phonix-library/) in its own window.
- Stories, quizzes and fixes published to the website show up in the app straight away. You don't need a new app version for them.
- Students stay signed in between launches.
- Videos play inside the page and can go full screen.
- Retelling uses the camera and microphone. iOS asks the student for permission the first time.
- Links to other websites open in Safari.
- With no internet, the app shows a "Try again" message.

You need a Mac to build it. Apple doesn't allow iPhone apps to be built on Windows or Linux.

## Put it on an iPhone with a free Apple ID (lasts 7 days)

**What you need**
- A Mac with a recent Xcode. Xcode is free in the Mac App Store and the download is large.
- The iPhone, and its cable.
- Any Apple ID. You don't need to pay or join anything.

**Steps**
1. **Get the code.** Open https://github.com/licacademylibrary-byte/Lic-Academy-library/tree/ios-app, press the green **Code** button and choose **Download ZIP**. Double-click the ZIP to unzip it.
2. **Make the Xcode project.** This is a one-time step.
   - Open **Terminal**.
   - If you don't have Homebrew yet, install it with the command shown on https://brew.sh.
   - Run: `brew install xcodegen`
   - Type `cd ` (with a space after it), drag the unzipped **ios-app** folder into the Terminal window, then press Return.
   - Run: `xcodegen`
   - This creates **PhoenixAcademy.xcodeproj** in that folder.
3. **Open the project.** Double-click **PhoenixAcademy.xcodeproj** to open it in Xcode.
4. **Add your Apple ID.** In Xcode, go to **Xcode → Settings → Accounts**, press **+**, choose **Apple ID** and sign in.
5. **Choose who signs the app.**
   - In the left panel, click the blue **PhoenixAcademy** project.
   - Choose the **PhoenixAcademy** target, then open **Signing & Capabilities**.
   - Under **Team**, pick **"Your Name (Personal Team)"**.
   - If Xcode says the bundle identifier isn't available, change **Bundle Identifier** to something only you would use, e.g. `com.yourname.phoenixacademy`.
6. **Connect the iPhone.** Plug it into the Mac, unlock it, and tap **Trust** on the phone.
7. **Turn on Developer Mode** (iOS 16 and later).
   - On the iPhone, open **Settings → Privacy & Security → Developer Mode**, turn it on and let the phone restart.
   - After the restart, confirm **Turn On**.
   - If the switch isn't there, do step 8 once and it will appear.
8. **Run the app.** At the top of the Xcode window, choose your iPhone as the device, then press the **▶ Run** button. Xcode builds the app and installs it on the phone.
9. **Trust the developer on the phone.** The first time, iOS blocks the app until you trust it.
   - Open **Settings → General → VPN & Device Management**.
   - Tap your Apple ID under "Developer App", then tap **Trust**.
   - Now open **Phoenix Academy** from the home screen.

**Limits of a free Apple ID**
- The app stops opening after **7 days**. To renew it, plug the phone into the Mac again and press **▶ Run**. Signed-in accounts and saved progress stay on the phone.
- It only works on phones you plug into your own Mac. You can't send it to students.
- At most 3 apps installed this way per phone.

## What TestFlight adds

TestFlight is Apple's way to share test versions of an app. It needs the **Apple Developer Program**, which costs **$99 a year**. That hasn't been agreed to, so nothing here signs up for it.

With it:
- **No cable and no Mac per phone.** Students install Apple's free TestFlight app and join through an email invitation or a public link. You can have up to 10,000 testers.
- **Each build works for 90 days** instead of 7. Uploading a new build renews it, and the phones update themselves.
- **Uploading a build:** in Xcode choose **Product → Archive**, then **Distribute App → App Store Connect**.
- **Apple reviews the first build** before it can go to people outside your team. This review is quick and lighter than the App Store review.
- **The App Store is a separate step.** It would need a full App Store review. Apple sometimes turns down apps that only show a website, so the App Store may ask for more app-like features.

## Without building anything

The website already works as a home-screen app on any iPhone, for free and without a time limit:
1. Open the library in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
