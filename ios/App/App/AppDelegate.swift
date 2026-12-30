import UIKit
import Capacitor
import AppIntents

class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        return true
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        ApplicationDelegateProxy.shared.application(application, supportedInterfaceOrientationsFor: window)
    }
}

// "Hey Siri, listen with Dojang", the Action Button, Spotlight and the Shortcuts app.
struct StartListeningIntent: AppIntent {
    static let title: LocalizedStringResource = "Start listening"
    static let description = IntentDescription("Opens Dojang and starts listening to a conversation.")
    static let openAppWhenRun = true

    @MainActor
    func perform() async throws -> some IntentResult {
        _ = await UIApplication.shared.open(URL(string: "dojang://listen")!)
        return .result()
    }
}

struct HowDoISayIntent: AppIntent {
    static let title: LocalizedStringResource = "How do I say"
    static let description = IntentDescription("Say something in English and get the Korean.")
    static let openAppWhenRun = true

    @MainActor
    func perform() async throws -> some IntentResult {
        _ = await UIApplication.shared.open(URL(string: "dojang://say")!)
        return .result()
    }
}

struct DojangShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: StartListeningIntent(), phrases: ["Listen with \(.applicationName)", "Start \(.applicationName)"], shortTitle: "Listen", systemImageName: "mic.fill")
        AppShortcut(intent: HowDoISayIntent(), phrases: ["How do I say with \(.applicationName)", "Ask \(.applicationName)"], shortTitle: "How do I say", systemImageName: "text.bubble.fill")
    }
}
