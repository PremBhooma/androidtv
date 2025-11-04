// import { useEffect } from "react";
// import NetInfo from "@react-native-community/netinfo";
// import { DevSettings } from "react-native";

// export default function useNetworkAutoReload() {
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       if (state.isConnected && state.isInternetReachable !== false) {
//         // ✅ Refresh the app when internet comes back
//         DevSettings.reload();
//       }
//     });

//     return () => unsubscribe();
//   }, []);
// }

// hooks/useNetworkAutoReload.js
import { useEffect, useRef } from "react";
import NetInfo from "@react-native-community/netinfo";
import { DevSettings } from "react-native";

export default function useNetworkAutoReload() {
  const wasConnected = useRef(true); // store previous state

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const isOnline = state.isConnected && state.isInternetReachable !== false;

      // ✅ reload only when switching from offline ➝ online
      if (!wasConnected.current && isOnline) {
        DevSettings.reload();
      }

      wasConnected.current = isOnline;
    });

    return () => unsubscribe();
  }, []);
}
