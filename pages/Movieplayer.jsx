// import React, { useRef, useState, useEffect } from "react";
// import { View, TouchableOpacity, Text, StyleSheet, StatusBar, TouchableWithoutFeedback, Modal, FlatList } from "react-native";
// import Video from "react-native-video";
// import Slider from "@react-native-community/slider";
// import { LucidePlay, LucidePause, LucideArrowBigLeft, LucideRotateCcw, LucideRotateCw, LucideVolume2, LucideVolumeOff, LucideMaximize, LucideMinimize, LucideSettings, LucideScaling, LucideX } from "lucide-react-native";
// import { useFocusEffect, useNavigation } from "@react-navigation/native";
// import Orientation from "react-native-orientation-locker";
// import Immersive from "react-native-immersive";
// import Movieapi from "../components/api/Movieapi";
// import Moviestatapi from "../components/api/Moviestatapi";
// import { useSafeAreaInsets } from "react-native-safe-area-context";

// export default function Movieplayer({ route }) {
//     const insets = useSafeAreaInsets();
//     const { movie_uuid, type, user_uid, language_Id, videoUrl, movieWatchTime, referenceUid, user_id } = route.params;
//     const videoRef = useRef(null);
//     const [paused, setPaused] = useState(false);
//     const [currentTime, setCurrentTime] = useState(movieWatchTime);
//     const [duration, setDuration] = useState(0);
//     const [volume, setVolume] = useState(1);
//     const [showSlider, setShowSlider] = useState(false);
//     const [fullscreen, setFullscreen] = useState(true);
//     const [showControls, setShowControls] = useState(true);
//     const [resolutions, setResolutions] = useState([]);
//     const [languages, setLanguages] = useState([]);
//     const [selectedResolution, setSelectedResolution] = useState("720p");
//     const [selectedLanguageId, setSelectedLanguageId] = useState(language_Id || "1");
//     const [videoSource, setVideoSource] = useState(videoUrl);
//     // Modal visibility
//     const [settingsVisible, setSettingsVisible] = useState(false);
//     const [errorMessage, setErrorMessage] = useState("");
//     const [isSourceLoading, setIsSourceLoading] = useState(false);
//     const [isLoading, setIsLoading] = useState(true);
//     const [isVideoLoaded, setIsVideoLoaded] = useState(false);

//     const navigation = useNavigation();
//     // Aspect ratio state
//     const aspectModes = ["contain", "cover", "stretch"];
//     const [aspectIndex, setAspectIndex] = useState(0);

//     const controlsTimeout = useRef(null);
//     const currentTimeRef = useRef(0);

//     const togglePlay = () => {
//         resetControlsTimer();
//         setPaused(!paused);
//     };

//     const addWatchHistory = (type, watch_time) => {
//         if (!user_id) return;
//         setIsSourceLoading(true);
//         Moviestatapi.post('/addwatchhistory', {
//             user_id: user_id,
//             movie_uid: movie_uuid,
//             video_type: type,
//             watch_time: watch_time,
//         }).then((response) => {
//             let data = response.data;
//             if (data.status === "error") {
//                 let finalresponse = {
//                     status: "error",
//                     message: data.message
//                 };
//                 setErrorMessage(finalresponse);
//                 setIsSourceLoading(false);
//                 return false;
//             }
//             setErrorMessage('');
//             setIsSourceLoading(false);
//             return true;
//         }).catch((error) => {
//             let finalresponse = {
//                 status: "error",
//                 message: error.message
//             };
//             setErrorMessage(finalresponse);
//             setIsSourceLoading(false);
//             return false;
//         });
//     }

//     const onClose = (watch_time) => {
//         setIsSourceLoading(true);
//         Moviestatapi.post('/addwatchtime', {
//             reference_uid: referenceUid,
//             watch_time: watch_time,
//             videotype: type,
//         }).then((response) => {
//             let data = response.data;
//             if (data.status === "error") {
//                 let finalresponse = {
//                     status: "error",
//                     message: data.message
//                 };
//                 setErrorMessage(finalresponse);
//                 setIsSourceLoading(false);
//                 return false;
//             }
//             addWatchHistory(type, watch_time);
//             // setSrc('');
//             // setReferenceUid('');
//             // setMovieWatchTime(0);
//             // setVideotype('');
//             setErrorMessage('');
//             // setIsPlaying(false);
//             setIsSourceLoading(false);
//             navigation.goBack();
//         }).catch((error) => {
//             console.error("Error closing video player:", error);
//             let finalresponse = {
//                 status: "error",
//                 message: error.message
//             };
//             setErrorMessage(finalresponse);
//         })
//     }

//     const fetchVideoOptions = async () => {
//         try {
//             if (!user_uid) {
//                 // Handle case where user is not logged in
//                 setResolutions(["720p"]);
//                 setLanguages([{ id: "1", name: "Default" }]);
//                 setSelectedResolution("720p");
//                 setSelectedLanguageId("1");
//                 setIsLoading(false);
//                 return;
//             }
//             const user_data = {
//                 user_uid: user_uid,
//             }
//             const response = await Movieapi.get(`${movie_uuid}/${user_uid}/resolutionsandlanguages`);
//             const data = await response.data;
//             setResolutions(data.resolutions?.length ? data.resolutions : ["720p"]);
//             setLanguages(
//                 data.languages?.length ? data.languages : [{ id: "1", name: "Default" }]
//             );
//             // setSelectedLanguageId(data.languages?.[0]?.id || language_Id);

//             if (data.userPreferences) {
//                 setSelectedResolution(data.userPreferences.resolution || "720p");
//                 setSelectedLanguageId(data.userPreferences.languageId || language_Id || data.languages?.[0]?.id || "1");
//             } else if (language_Id && data.languages.some(lang => lang.id === language_Id)) {
//                 setSelectedLanguageId(language_Id); // Ensure language_Id is used if valid
//             } else {
//                 setSelectedResolution("720p");
//                 setSelectedLanguageId(data.languages?.[0]?.id || "1");
//             }
//         } catch (error) {
//             console.error("Error fetching video options:", error);
//             setResolutions(["720p"]);
//             setLanguages([{ id: "1", name: "Default" }]);
//             setSelectedLanguageId(language_Id || "1");
//             setSelectedResolution("720p");
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchVideoOptions();
//     }, [movie_uuid, user_uid]);

//     const savePreferences = async (resolution, languageId) => {
//         try {
//             await Movieapi.post(`savemoviepreferences`, {
//                 movie_uuid: movie_uuid,
//                 resolution: resolution,
//                 languageId: languageId,
//                 user_uuid: user_uid,
//             })
//         } catch (error) {
//             console.error("Error saving preferences:", error);
//         }
//     }

//     const changeVideoSource = async (resolution, languageId) => {
//         if (!resolutions.includes(resolution) || !languages.some(lang => lang.id === languageId)) {
//             setErrorMessage("Invalid resolution or language selected");
//             return;
//         }
//         setIsSourceLoading(true);

//         try {
//             const response = await Movieapi.get(
//                 `${movie_uuid}/videourl?resolution=${resolution}&languageId=${languageId}`
//             );
//             const data = await response.data;
//             if (!data.videoUrl) {
//                 console.error("No video URL found");
//                 setIsSourceLoading(false);
//                 return;
//             }

//             await savePreferences(resolution, languageId);

//             const resumeTime = currentTimeRef.current;
//             const wasPlaying = !paused;

//             // Update source (this re-renders <Video>)
//             setVideoSource(data.videoUrl);
//             setSelectedResolution(resolution);
//             setSelectedLanguageId(languageId);

//             // After new source loads → seek back
//             setTimeout(() => {
//                 if (resumeTime > 0) {
//                     videoRef.current?.seek(resumeTime);
//                 }
//                 if (wasPlaying) {
//                     setPaused(false); // auto-resume
//                 }
//             }, 500);
//         } catch (error) {
//             console.error("Error changing video source:", error);
//             setIsSourceLoading(false);
//         }
//     };

//     const onLoad = (data) => {
//         setDuration(data.duration);
//         if (movieWatchTime > 0) {
//             videoRef.current?.seek(movieWatchTime);
//             setCurrentTime(movieWatchTime);
//             currentTimeRef.current = movieWatchTime;
//         }
//         setIsVideoLoaded(true);
//     }
//     const onProgress = (data) => {
//         if (!isVideoLoaded) return;
//         resetControlsTimer();
//         currentTimeRef.current = data.currentTime;
//         setCurrentTime(data.currentTime);
//     };

//     useEffect(() => {
//         const interval = setInterval(() => {
//             if (currentTimeRef.current > 0) {
//                 addWatchHistory(type, Math.floor(currentTimeRef.current));
//             }
//         }, 15000); // every 15s

//         return () => clearInterval(interval);
//     }, []);

//     const handleSeek = (time) => {
//         resetControlsTimer();
//         videoRef.current?.seek(time);
//         setCurrentTime(time);
//     };

//     const skip = (sec) => {
//         resetControlsTimer();
//         let newTime = Math.min(Math.max(currentTime + sec, 0), duration);
//         handleSeek(newTime);
//     };

//     const toggleFullscreen = () => {
//         resetControlsTimer();
//         setFullscreen(!fullscreen);
//         StatusBar.setHidden(!fullscreen, "fade");
//     };

//     const formatTime = (seconds) => {
//         const mins = Math.floor(seconds / 60);
//         const secs = Math.floor(seconds % 60);
//         return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
//     };

//     // Auto-hide logic
//     const resetControlsTimer = () => {
//         if (controlsTimeout.current) {
//             clearTimeout(controlsTimeout.current);
//         }
//         controlsTimeout.current = setTimeout(() => {
//             setShowControls(false);
//             setShowSlider(false);
//         }, 4000);
//     };

//     const handleScreenPress = () => {
//         if (showControls) {
//             setShowControls(false);
//             setShowSlider(false);
//             if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
//         } else {
//             setShowControls(true);
//             resetControlsTimer();
//         }
//     };

//     useEffect(() => {
//         if (showControls) resetControlsTimer();
//         return () => {
//             if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
//         };
//     }, [showControls]);

//     const lastVolume = useRef(1);

//     const toggleMute = () => {
//         resetControlsTimer();
//         setShowSlider(!showSlider);
//         if (volume === 0) {
//             setVolume(lastVolume.current || 1);
//         } else {
//             lastVolume.current = volume;
//             setVolume(0);
//         }
//     };

//     // useEffect(() => {
//     //     setVideoSource(videoUrl);
//     //     Orientation.unlockAllOrientations();
//     //     Orientation.lockToLandscape();
//     //     StatusBar.setHidden(true, "fade");
//     //     Immersive.on();
//     //     return () => {
//     //         Orientation.lockToPortrait();
//     //         StatusBar.setHidden(false, "fade");
//     //         Immersive.off();
//     //     };
//     // }, []);

//     return (
//         <View className="flex-1"
//             style={{ paddingTop: insets.top, paddingBottom: insets.bottom, paddingLeft: insets.left, paddingRight: insets.right, backgroundColor: "black" }}
            
//         >
//             <View style={styles.container}>
//                 <View style={StyleSheet.absoluteFill}>
//                     <Video
//                         ref={videoRef}
//                         source={{ uri: videoSource }}
//                         style={styles.video}
//                         paused={paused}
//                         volume={volume}
//                         onLoad={onLoad}
//                         onProgress={onProgress}
//                         resizeMode={aspectModes[aspectIndex]} // dynamic aspect
//                         onEnd={() => {
//                             setPaused(true);
//                             setCurrentTime(0);
//                             videoRef.current?.seek(0);
//                         }}
//                     // selectedAudioTrack={{ type: "language", value: selectedAudio }}
//                     />

//                     <TouchableWithoutFeedback onPress={handleScreenPress}>
//                         <View
//                             style={StyleSheet.absoluteFill}
//                         />
//                     </TouchableWithoutFeedback>
//                 </View>

//                 {showControls && (
//                     <>
//                         {/* Top Controls */}
//                         <View style={styles.topControls}>
//                             <TouchableOpacity onPress={() => onClose(currentTime)}>
//                                 <LucideArrowBigLeft color="white" size={26} />
//                             </TouchableOpacity>
//                             <TouchableOpacity onPress={toggleFullscreen}>
//                                 {fullscreen ? (
//                                     <LucideMinimize color="white" size={22} />
//                                 ) : (
//                                     <LucideMaximize color="white" size={22} />
//                                 )}
//                             </TouchableOpacity>
//                         </View>

//                         {/* Center Controls */}
//                         <View style={styles.centerControls}>
//                             <TouchableOpacity onPress={() => skip(-10)}>
//                                 <LucideRotateCcw color="white" size={22} />
//                             </TouchableOpacity>

//                             <TouchableOpacity onPress={togglePlay} style={{ marginHorizontal: 30 }}>
//                                 {paused ? (
//                                     <LucidePlay color="white" size={42} />
//                                 ) : (
//                                     <LucidePause color="white" size={42} />
//                                 )}
//                             </TouchableOpacity>

//                             <TouchableOpacity onPress={() => { skip(10) }}>
//                                 <LucideRotateCw color="white" size={22} />
//                             </TouchableOpacity>
//                         </View>

//                         {/* Bottom Controls */}
//                         <View style={styles.bottomControls}>
//                             <Text style={styles.time}>{formatTime(currentTime)}</Text>

//                             <Slider
//                                 style={styles.progress}
//                                 minimumValue={0}
//                                 maximumValue={duration}
//                                 value={currentTime}
//                                 onSlidingComplete={handleSeek}
//                                 minimumTrackTintColor="#e50914"
//                                 maximumTrackTintColor="#e5e5e5b9"
//                                 thumbTintColor="#fff"
//                             />

//                             <Text style={styles.time}>{formatTime(duration)}</Text>

//                             <View style={{ alignItems: "center", marginLeft: 10 }}>
//                                 {showSlider && (
//                                     <Slider
//                                         style={styles.volumeSlider}
//                                         minimumValue={0}
//                                         maximumValue={1}
//                                         value={volume}
//                                         onValueChange={(val) => {
//                                             resetControlsTimer();
//                                             setVolume(val);
//                                             if (val > 0) lastVolume.current = val;
//                                         }}
//                                         minimumTrackTintColor="#fff"
//                                         maximumTrackTintColor="#ff0000ff"
//                                     />
//                                 )}
//                                 <TouchableOpacity onPress={toggleMute}>
//                                     {volume > 0 ? (
//                                         <LucideVolume2 color="white" size={22} />
//                                     ) : (
//                                         <LucideVolumeOff color="white" size={22} />
//                                     )}
//                                 </TouchableOpacity>
//                             </View>
//                             <TouchableOpacity
//                                 onPress={() => {
//                                     setAspectIndex((aspectIndex + 1) % aspectModes.length);
//                                     resetControlsTimer();
//                                 }}
//                                 style={{ marginHorizontal: 10 }}
//                             >
//                                 <LucideScaling color="white" size={22} />
//                             </TouchableOpacity>
//                             {type === "Movie" &&
//                                 <TouchableOpacity onPress={() => {
//                                     setSettingsVisible(true);
//                                     resetControlsTimer();
//                                 }}>
//                                     <LucideSettings color="white" size={22} />
//                                 </TouchableOpacity>
//                             }
//                         </View>
//                     </>
//                 )}

//                 {/* Settings Modal */}
//                 <Modal
//                     visible={settingsVisible}
//                     animationType="slide"
//                     transparent={true}
//                     onRequestClose={() => setSettingsVisible(false)}
//                 >
//                     <View style={styles.modalOverlay}>
//                         <View style={styles.modalBox}>
//                             <LucideX
//                                 onPress={() => {
//                                     resetControlsTimer();
//                                     setSettingsVisible(false);
//                                 }}
//                                 color="#e50914" size={22} style={{ position: "absolute", top: 10, right: 10 }} />
//                             <View style={{ width: "50%" }}>
//                                 <Text style={styles.modalTitle}>Audio Tracks</Text>
//                                 <FlatList
//                                     data={languages}
//                                     keyExtractor={(item) => item.id}
//                                     renderItem={({ item }) => (
//                                         <TouchableOpacity
//                                             style={[
//                                                 styles.optionButton,
//                                                 selectedLanguageId === item.id && { backgroundColor: "#e50914" }
//                                             ]}
//                                             onPress={() => {
//                                                 setSelectedLanguageId(item.id);
//                                                 changeVideoSource(selectedResolution, item.id);
//                                             }}
//                                         >
//                                             <Text style={styles.optionText}>{item.name}</Text>
//                                         </TouchableOpacity>
//                                     )}
//                                     horizontal
//                                 />
//                             </View>
//                             <View style={{ width: "50%" }}>
//                                 <Text style={styles.modalTitle}>Quality</Text>
//                                 <FlatList
//                                     data={resolutions}
//                                     keyExtractor={(item) => item}
//                                     renderItem={({ item }) => (
//                                         <TouchableOpacity
//                                             style={[
//                                                 styles.optionButton,
//                                                 selectedResolution === item && { backgroundColor: "#e50914" }
//                                             ]}
//                                             onPress={() => {
//                                                 setSelectedResolution(item);
//                                                 changeVideoSource(item, selectedLanguageId);
//                                             }}
//                                         >
//                                             <Text style={styles.optionText}>{item}</Text>
//                                         </TouchableOpacity>
//                                     )}
//                                     horizontal
//                                 />
//                             </View>
//                         </View>
//                     </View>
//                 </Modal>
//             </View>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         backgroundColor: "black",
//         flex: 1,
//         justifyContent: "center"
//     },
//     video: {
//         width: "100%",
//         height: "100%"
//     },
//     topControls: {
//         position: "absolute",
//         top: 15,
//         left: 15,
//         right: 15,
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center"
//     },
//     centerControls: {
//         position: "absolute",
//         alignSelf: "center",
//         top: "42%",
//         flexDirection: "row",
//         alignItems: "center"
//     },
//     bottomControls: {
//         position: "absolute",
//         bottom: 20,
//         left: 10,
//         right: 10,
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between"
//     },
//     progress: {
//         flex: 1,
//         marginHorizontal: 1
//     },
//     time: {
//         color: "white",
//         fontSize: 12
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.6)",
//         justifyContent: "center",
//         alignItems: "center"
//     },
//     modalBox: {
//         backgroundColor: "#222",
//         padding: 20,
//         borderRadius: 10,
//         width: "80%",
//         flexDirection: "row",
//     },
//     modalTitle: {
//         color: "white",
//         fontSize: 16,
//         marginVertical: 10
//     },
//     optionButton: {
//         padding: 10,
//         borderRadius: 6,
//         backgroundColor: "#444",
//         margin: 5
//     },
//     optionText: {
//         color: "white"
//     },
//     closeButton: {
//         marginTop: 20,
//         padding: 10,
//         backgroundColor: "#e50914",
//         borderRadius: 6,
//         alignItems: "center"
//     },
//     volumeSlider: {
//         position: "absolute",
//         width: 100,
//         height: 20,
//         transform: [{ rotate: "-90deg" }],
//         marginTop: -50,
//     },
// });

import React, { useRef, useState, useEffect } from "react";
import { View, TouchableOpacity, Text, StyleSheet, StatusBar, TouchableWithoutFeedback, Modal, FlatList, ActivityIndicator } from "react-native";
import Video from "react-native-video";
import Slider from "@react-native-community/slider";
import { LucidePlay, LucidePause, LucideArrowBigLeft, LucideRotateCcw, LucideRotateCw, LucideVolume2, LucideVolumeOff, LucideMaximize, LucideMinimize, LucideSettings, LucideScaling, LucideX } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import Movieapi from "../components/api/Movieapi";
import Moviestatapi from "../components/api/Moviestatapi";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Movieplayer({ route }) {
    const insets = useSafeAreaInsets();
    const { movie_uuid, type, user_uid, language_Id, videoUrl, movieWatchTime, referenceUid, user_id } = route.params;
    const videoRef = useRef(null);
    const [paused, setPaused] = useState(false);
    const [currentTime, setCurrentTime] = useState(movieWatchTime || 0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [showSlider, setShowSlider] = useState(false);
    const [fullscreen, setFullscreen] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const [resolutions, setResolutions] = useState([]);
    const [languages, setLanguages] = useState([]);
    const [selectedResolution, setSelectedResolution] = useState("720p");
    const [selectedLanguageId, setSelectedLanguageId] = useState(language_Id || "1");
    const [videoSource, setVideoSource] = useState(videoUrl || null);
    const [settingsVisible, setSettingsVisible] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [isSourceLoading, setIsSourceLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);

    const navigation = useNavigation();
    const aspectModes = ["contain", "cover", "stretch"];
    const [aspectIndex, setAspectIndex] = useState(0);

    const controlsTimeout = useRef(null);
    const currentTimeRef = useRef(movieWatchTime || 0);

    // A ref to keep whether we were playing before a source switch (so we can resume)
    const wasPlayingBeforeSwitch = useRef(false);

    // Helper: reset hide-controls timer
    const resetControlsTimer = () => {
        if (controlsTimeout.current) {
            clearTimeout(controlsTimeout.current);
        }
        controlsTimeout.current = setTimeout(() => {
            setShowControls(false);
            setShowSlider(false);
        }, 4000);
    };

    useEffect(() => {
        return () => {
            if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
        };
    }, []);

    // Fetch resolutions / languages (unchanged)
    const fetchVideoOptions = async () => {
        try {
            if (!user_uid) {
                setResolutions(["720p"]);
                setLanguages([{ id: "1", name: "Default" }]);
                setSelectedResolution("720p");
                setSelectedLanguageId("1");
                setIsLoading(false);
                return;
            }
            const response = await Movieapi.get(`${movie_uuid}/${user_uid}/resolutionsandlanguages`);
            const data = response.data;
            setResolutions(data.resolutions?.length ? data.resolutions : ["720p"]);
            setLanguages(data.languages?.length ? data.languages : [{ id: "1", name: "Default" }]);

            if (data.userPreferences) {
                setSelectedResolution(data.userPreferences.resolution || "720p");
                setSelectedLanguageId(data.userPreferences.languageId || language_Id || data.languages?.[0]?.id || "1");
            } else if (language_Id && data.languages.some(lang => lang.id === language_Id)) {
                setSelectedLanguageId(language_Id);
            } else {
                setSelectedResolution("720p");
                setSelectedLanguageId(data.languages?.[0]?.id || "1");
            }
        } catch (error) {
            console.error("Error fetching video options:", error);
            setResolutions(["720p"]);
            setLanguages([{ id: "1", name: "Default" }]);
            setSelectedLanguageId(language_Id || "1");
            setSelectedResolution("720p");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchVideoOptions();
    }, [movie_uuid, user_uid]);

    // Save preferences (unchanged)
    const savePreferences = async (resolution, languageId) => {
        try {
            await Movieapi.post(`savemoviepreferences`, {
                movie_uuid: movie_uuid,
                resolution: resolution,
                languageId: languageId,
                user_uuid: user_uid,
            });
        } catch (error) {
            console.error("Error saving preferences:", error);
        }
    };

    // changeVideoSource: improved and race-safe
    const changeVideoSource = async (resolution, languageId) => {
        if (!resolutions.includes(resolution) || !languages.some(lang => lang.id === languageId)) {
            setErrorMessage("Invalid resolution or language selected");
            return;
        }

        setIsSourceLoading(true);

        try {
            const resp = await Movieapi.get(`${movie_uuid}/videourl?resolution=${resolution}&languageId=${languageId}`);
            const data = resp.data;
            if (!data.videoUrl) {
                setIsSourceLoading(false);
                console.error("No video URL found");
                return;
            }

            await savePreferences(resolution, languageId);

            // Save resume time and playing state
            const resumeTime = currentTimeRef.current || 0;
            wasPlayingBeforeSwitch.current = !paused;

            // Pause immediately so native player isn't playing both
            setPaused(true);
            setIsVideoLoaded(false);

            // Force unmount the old Video by clearing the source briefly.
            // This avoids native overlays / old surface staying visible.
            setVideoSource(null);

            // Small delay ensures the old native surface is destroyed before mounting new one.
            // 50ms is enough in practice; adjust if you see issues on specific devices.
            setTimeout(() => {
                setVideoSource(data.videoUrl);
                setSelectedResolution(resolution);
                setSelectedLanguageId(languageId);

                // Store resumeTime so onLoad can seek
                currentTimeRef.current = resumeTime;

                // isSourceLoading remains true until onLoad
            }, 70);
        } catch (error) {
            console.error("Error changing video source:", error);
            setIsSourceLoading(false);
        }
    };

    // onLoad: do the resume seeking and resume playing if needed
    const onLoad = (data) => {
        setDuration(data.duration || 0);

        // Seek to saved resume time (if any)
        const resume = currentTimeRef.current || 0;
        if (resume > 0 && videoRef.current?.seek) {
            try {
                videoRef.current.seek(resume);
                setCurrentTime(resume);
            } catch (err) {
                // sometimes native seek throws if called too early - ignore and let native handle it
                console.warn("seek failed onLoad:", err);
            }
        }

        // If we were playing before the switch, resume playback
        if (wasPlayingBeforeSwitch.current) {
            setPaused(false);
        }

        setIsVideoLoaded(true);
        setIsSourceLoading(false);
    };

    const onProgress = (data) => {
        if (!isVideoLoaded) return;
        resetControlsTimer();
        currentTimeRef.current = data.currentTime;
        setCurrentTime(data.currentTime);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            if (currentTimeRef.current > 0) {
                addWatchHistory(type, Math.floor(currentTimeRef.current));
            }
        }, 15000); // every 15s

        return () => clearInterval(interval);
    }, []);

    const addWatchHistory = (type, watch_time) => {
        if (!user_id) return;
        Moviestatapi.post('/addwatchhistory', {
            user_id: user_id,
            movie_uid: movie_uuid,
            video_type: type,
            watch_time: watch_time,
        }).catch((error) => {
            console.error("addWatchHistory error:", error);
        });
    };

    const onClose = (watch_time) => {
        setIsSourceLoading(true);
        Moviestatapi.post('/addwatchtime', {
            reference_uid: referenceUid,
            watch_time: watch_time,
            videotype: type,
        }).then(() => {
            addWatchHistory(type, watch_time);
            setIsSourceLoading(false);
            navigation.goBack();
        }).catch((error) => {
            console.error("Error closing video player:", error);
            setErrorMessage({ status: "error", message: error.message });
            setIsSourceLoading(false);
        });
    };

    const handleSeek = (time) => {
        resetControlsTimer();
        videoRef.current?.seek(time);
        setCurrentTime(time);
        currentTimeRef.current = time;
    };

    const skip = (sec) => {
        resetControlsTimer();
        let newTime = Math.min(Math.max(currentTime + sec, 0), duration);
        handleSeek(newTime);
    };

    const togglePlay = () => {
        resetControlsTimer();
        setPaused(!paused);
    };

    const toggleFullscreen = () => {
        resetControlsTimer();
        setFullscreen(!fullscreen);
        StatusBar.setHidden(!fullscreen, "fade");
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    const lastVolume = useRef(1);
    const toggleMute = () => {
        resetControlsTimer();
        setShowSlider(!showSlider);
        if (volume === 0) {
            setVolume(lastVolume.current || 1);
        } else {
            lastVolume.current = volume;
            setVolume(0);
        }
    };

    const handleScreenPress = () => {
        if (showControls) {
            setShowControls(false);
            setShowSlider(false);
            if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
        } else {
            setShowControls(true);
            resetControlsTimer();
        }
    };

    // UI
    return (
        <View className="flex-1"
            style={{ paddingTop: insets.top, paddingBottom: insets.bottom, paddingLeft: insets.left, paddingRight: insets.right, backgroundColor: "black" }}
        >
            <View style={styles.container}>
                <View style={StyleSheet.absoluteFill}>
                    {videoSource ? (
                        // Important: use key so native player unmounts/mounts on source change
                        <Video
                            key={videoSource}
                            ref={videoRef}
                            source={{ uri: videoSource }}
                            style={styles.video}
                            paused={paused}
                            volume={volume}
                            onLoad={onLoad}
                            onProgress={onProgress}
                            resizeMode={aspectModes[aspectIndex]}
                            onEnd={() => {
                                setPaused(true);
                                setCurrentTime(0);
                                videoRef.current?.seek(0);
                            }}
                        />
                    ) : (
                        // empty container while switching to avoid overlay
                        <View style={[styles.video, { justifyContent: "center", alignItems: "center" }]}>
                            <Text style={{ color: "#fff", marginBottom: 8 }}>Switching quality...</Text>
                            <ActivityIndicator size="small" color="#e50914" />
                        </View>
                    )}

                    <TouchableWithoutFeedback onPress={handleScreenPress}>
                        <View
                            style={StyleSheet.absoluteFill}
                        />
                    </TouchableWithoutFeedback>
                </View>

                {/* show a global loader while switching source */}
                {isSourceLoading && (
                    <View style={styles.sourceLoader}>
                        <ActivityIndicator size="large" color="#e50914" />
                    </View>
                )}

                {showControls && (
                    <>
                        {/* Top Controls */}
                        <View style={styles.topControls}>
                            <TouchableOpacity onPress={() => onClose(currentTime)}>
                                <LucideArrowBigLeft color="white" size={26} />
                            </TouchableOpacity>
                            {/* <TouchableOpacity onPress={toggleFullscreen}>
                                {fullscreen ? (
                                    <LucideMinimize color="white" size={22} />
                                ) : (
                                    <LucideMaximize color="white" size={22} />
                                )}
                            </TouchableOpacity> */}
                        </View>

                        {/* Center Controls */}
                        <View style={styles.centerControls}>
                            <TouchableOpacity onPress={() => skip(-10)}>
                                <LucideRotateCcw color="white" size={22} />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={togglePlay} style={{ marginHorizontal: 30 }}>
                                {paused ? (
                                    <LucidePlay color="white" size={42} />
                                ) : (
                                    <LucidePause color="white" size={42} />
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => { skip(10) }}>
                                <LucideRotateCw color="white" size={22} />
                            </TouchableOpacity>
                        </View>

                        {/* Bottom Controls */}
                        <View style={styles.bottomControls}>
                            <Text style={styles.time}>{formatTime(currentTime)}</Text>

                            <Slider
                                style={styles.progress}
                                minimumValue={0}
                                maximumValue={duration}
                                value={currentTime}
                                onSlidingComplete={handleSeek}
                                minimumTrackTintColor="#e50914"
                                maximumTrackTintColor="#e5e5e5b9"
                                thumbTintColor="#fff"
                            />

                            <Text style={styles.time}>{formatTime(duration)}</Text>

                            <View style={{ alignItems: "center", marginLeft: 10 }}>
                                {showSlider && (
                                    <Slider
                                        style={styles.volumeSlider}
                                        minimumValue={0}
                                        maximumValue={1}
                                        value={volume}
                                        onValueChange={(val) => {
                                            resetControlsTimer();
                                            setVolume(val);
                                            if (val > 0) lastVolume.current = val;
                                        }}
                                        minimumTrackTintColor="#fff"
                                        maximumTrackTintColor="#ff0000ff"
                                    />
                                )}
                                <TouchableOpacity onPress={toggleMute}>
                                    {volume > 0 ? (
                                        <LucideVolume2 color="white" size={22} />
                                    ) : (
                                        <LucideVolumeOff color="white" size={22} />
                                    )}
                                </TouchableOpacity>
                            </View>
                            {/* <TouchableOpacity
                                onPress={() => {
                                    setAspectIndex((aspectIndex + 1) % aspectModes.length);
                                    resetControlsTimer();
                                }}
                                style={{ marginHorizontal: 10 }}
                            >
                                <LucideScaling color="white" size={22} />
                            </TouchableOpacity> */}
                            {type === "Movie" &&
                                <TouchableOpacity onPress={() => {
                                    setSettingsVisible(true);
                                    resetControlsTimer();
                                }}
                                className="ml-3"
                                >
                                    <LucideSettings color="white" size={22} />
                                </TouchableOpacity>
                            }
                        </View>
                    </>
                )}

                {/* Settings Modal */}
                <Modal
                    visible={settingsVisible}
                    animationType="slide"
                    transparent={true}
                    onRequestClose={() => setSettingsVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalBox}>
                            <LucideX
                                onPress={() => {
                                    resetControlsTimer();
                                    setSettingsVisible(false);
                                }}
                                color="#e50914" size={22} style={{ position: "absolute", top: 10, right: 10 }} />
                            <View style={{ width: "50%" }}>
                                <Text style={styles.modalTitle}>Audio Tracks</Text>
                                <FlatList
                                    data={languages}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={[
                                                styles.optionButton,
                                                selectedLanguageId === item.id && { backgroundColor: "#e50914" }
                                            ]}
                                            onPress={() => {
                                                setSelectedLanguageId(item.id);
                                                changeVideoSource(selectedResolution, item.id);
                                            }}
                                        >
                                            <Text style={styles.optionText}>{item.name}</Text>
                                        </TouchableOpacity>
                                    )}
                                    horizontal
                                />
                            </View>
                            <View style={{ width: "50%" }}>
                                <Text style={styles.modalTitle}>Quality</Text>
                                <FlatList
                                    data={resolutions}
                                    keyExtractor={(item) => item}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={[
                                                styles.optionButton,
                                                selectedResolution === item && { backgroundColor: "#e50914" }
                                            ]}
                                            onPress={() => {
                                                setSelectedResolution(item);
                                                changeVideoSource(item, selectedLanguageId);
                                            }}
                                        >
                                            <Text style={styles.optionText}>{item}</Text>
                                        </TouchableOpacity>
                                    )}
                                    horizontal
                                />
                            </View>
                        </View>
                    </View>
                </Modal>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "black",
        flex: 1,
        justifyContent: "center"
    },
    video: {
        width: "100%",
        height: "100%"
    },
    topControls: {
        position: "absolute",
        top: 15,
        left: 15,
        right: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    centerControls: {
        position: "absolute",
        alignSelf: "center",
        top: "42%",
        flexDirection: "row",
        alignItems: "center"
    },
    bottomControls: {
        position: "absolute",
        bottom: 20,
        left: 10,
        right: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    progress: {
        flex: 1,
        marginHorizontal: 1
    },
    time: {
        color: "white",
        fontSize: 12
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center"
    },
    modalBox: {
        backgroundColor: "#222",
        padding: 20,
        borderRadius: 10,
        width: "80%",
        flexDirection: "row",
    },
    modalTitle: {
        color: "white",
        fontSize: 16,
        marginVertical: 10
    },
    optionButton: {
        padding: 10,
        borderRadius: 6,
        backgroundColor: "#444",
        margin: 5
    },
    optionText: {
        color: "white"
    },
    closeButton: {
        marginTop: 20,
        padding: 10,
        backgroundColor: "#e50914",
        borderRadius: 6,
        alignItems: "center"
    },
    volumeSlider: {
        position: "absolute",
        width: 100,
        height: 20,
        transform: [{ rotate: "-90deg" }],
        marginTop: -50,
    },
    sourceLoader: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 20,
        // semi-transparent overlay so user sees the switching state
        backgroundColor: "rgba(0,0,0,0.25)"
    }
});
