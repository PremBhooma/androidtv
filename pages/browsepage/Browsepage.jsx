import { View, Text, Image, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Browse from '../../components/browse/Browse'
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../../components/Sidebar';
import Trendingmovies from '../../components/browse/Trendingmovies';
import Latestrelease from '../../components/browse/Latestrelease';
import Comingsoon from '../../components/browse/Comingsoon';
import Movieapi from '../../components/api/Movieapi';
import Continuewatching from '../../components/browse/Continuewatching';

const Browsepage = () => {

    const [scheduleMoviesCount, setScheduleMoviesCount] = useState([]);
    const [isLoadingEffect, setIsLoadingEffect] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);

    const fetchScheduleMovies = async () => {
        setIsLoadingEffect(true);
        await Movieapi.get("getscheduledmoviescount")
            .then((response) => {
                let data = response.data;
                if (data.status === "error") {
                    setErrorMessage(data);
                    setIsLoadingEffect(false);
                    return false;
                }
                setScheduleMoviesCount(data.scheduleMoviesCount);
                setIsLoadingEffect(false);
                setErrorMessage("");
                return false;
            })
            .catch((error) => {
                setErrorMessage(error);
                setIsLoadingEffect(false);
                return false;
            });
    };

    useEffect(() => {
        fetchScheduleMovies();
    }, []);

    return (
        <LinearGradient
            colors={['#000000', '#5B0203']}
            className="flex-1 flex-row"
            style={{ flex: 1 }}
        >
            {/* === 1. Sticky Sidebar (Navigation) === */}
            <Sidebar />

            {/* === 2. Content Area (Scrollable) === */}
            <View className='flex-1'>
                <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
                    <LinearGradient
                        colors={['rgba(0,0,0,0.95)', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.3)', 'transparent']}
                        start={{ x: 0.1, y: 0.5 }}
                        end={{ x: 0.7, y: 0.5 }}
                        className="absolute top-0 left-0 right-0 bottom-0"
                    />
                    <Browse />
                    <Continuewatching />
                    <Latestrelease />
                    <Trendingmovies />
                    {scheduleMoviesCount > 0 &&
                        <Comingsoon />
                    }
                </ScrollView>
            </View>

        </LinearGradient>
    )
}

export default Browsepage