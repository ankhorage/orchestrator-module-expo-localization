---
'@ankhorage/orchestrator-module-expo-localization': patch
---

Resolve the optional `/admin-view` subpath through the `react-native` platform condition and declare Expo and React Native as optional peers, so standalone packed installs without UI peers stay valid while the root entrypoint remains UI-independent.
