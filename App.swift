import SwiftUI

@main
struct CatecismosApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color(red: 102/255, green: 51/255, blue: 0/255).ignoresSafeArea()
                WebView()
            }
        }
    }
}
