import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import Paymentapi from '../../components/api/Paymentapi';
import { useUserdetails } from '../zustand/useUserdetails';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 160) / 3;
const CARD_HEIGHT = 146;

// 🔹 Skeleton Loader Component
const SkeletonLoaderTV = ({ count = 6 }) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        paddingHorizontal: 16,
        paddingTop: 10,
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={{
            width: CARD_WIDTH,
            height: CARD_HEIGHT,
            marginBottom: 40,
            marginRight: 12,
            borderRadius: 12,
            overflow: 'hidden',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <LottieView
            source={require('../../public/assets/skeleton.json')}
            autoPlay
            loop
            resizeMode="cover"
            // style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
            style={{
              width: '100%',
              height: '100%',
              //   transform: [{ scale: 1.1 }],
            }}
          />
        </View>
      ))}
    </View>
  );
};

// 🔹 Main Payment History Screen
const Paymenthistory = () => {
  const { userInfo } = useUserdetails();
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [paymentsData, setPaymentsData] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [page, setPage] = useState(1);
  const limit = 6;

  const user_uid = userInfo.uuid;

  async function getAllPayments(newPage, newLimit, useruid) {
    setIsLoadingEffect(true);
    try {
      const response = await Paymentapi.get('getallpayments', {
        params: {
          page: newPage,
          limit: newLimit,
          user_uid: useruid,
        },
      });

      const data = response.data;
      if (data.status === 'error') {
        setErrorMessage({ message: data.message, server_res: data });
        setIsLoadingEffect(false);
        return;
      }

      setErrorMessage('');
      setPaymentsData(data.paymentdata);
      setTotalPages(data.totalpages);
    } catch (error) {
      const finalresponse = error.response
        ? { message: error.message, server_res: error.response.data }
        : { message: error.message, server_res: null };
      setErrorMessage(finalresponse);
    } finally {
      setIsLoadingEffect(false);
    }
  }

  useEffect(() => {
    getAllPayments(page, limit, user_uid);
  }, [page]);

  return (
    <LinearGradient
      colors={['#000000', '#5B0203']}
      className="flex-1 px-0 pt-4"
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* --- Header --- */}
        <View className="px-4 pb-4 flex flex-row items-start justify-between">
          <Text className="text-[#C02628] text-2xl font-bold">
            Payment History
          </Text>
          <Text className="text-white text-right text-sm leading-6 w-fit">
            Visit{' '}
            <Text className="text-[#d94b4b]">
              https://uat.bookmytheatre.com
            </Text>{' '}
            for more information
          </Text>
        </View>

        {/* --- Error Message --- */}
        {errorMessage && errorMessage.message ? (
          <Text className="text-red-500 text-center mb-4">
            {errorMessage.message}
          </Text>
        ) : null}

        {/* --- Loading Skeleton --- */}
        {isLoadingEffect ? (
          <SkeletonLoaderTV count={6} />
        ) : paymentsData && paymentsData.length > 0 ? (
          <View className="flex flex-wrap flex-row justify-start gap-[1%] px-4">
            {paymentsData.map((item, index) => (
              <View
                key={index}
                className="rounded-lg overflow-hidden mb-10 w-[32%] shadow-lg shadow-black/50"
              >
                <LinearGradient
                  colors={['#282828', '#C02628']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  className="p-6 h-44"
                >
                  {/* --- Watermark Logo --- */}
                  <View className="absolute right-0 bottom-0 opacity-30 items-center rounded-2xl">
                    <Image
                      source={require('../../public/assets/paymenthistory.png')}
                      className="h-20 w-20"
                      resizeMode="contain"
                    />
                  </View>

                  {/* --- Movie Details --- */}
                  <View className="flex-1">
                    <Text
                      className="text-white text-2xl font-bold mb-1 w-[90%]"
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {item.movie_details?.title || 'N/A'}
                    </Text>

                    <Text className="text-white text-sm opacity-80 mb-1">
                      {item.payment_ref_uid}
                    </Text>

                    <Text className="text-white text-base mb-3">
                      Date:{' '}
                      {new Date(item.payment_date_time).toLocaleString('en-IN')}
                    </Text>

                    {/* --- Status and Amount --- */}
                    <View className="flex-row items-center gap-3 mt-auto">
                      <View className="flex-row items-center bg-[#ffffff] px-2 py-1 rounded-md">
                        <View className="h-2 w-2 rounded-full bg-[#0CA201] mr-2" />
                        <Text className="text-[#0CA201] text-sm font-semibold">
                          {item.payment_status}
                        </Text>
                      </View>
                      <Text className="text-[#36FE27] text-lg font-bold">
                        {item.currency_symbol || '₹'}
                        {item.amount}
                      </Text>
                    </View>
                  </View>
                </LinearGradient>
              </View>
            ))}
          </View>
        ) : (
          <Text className="text-white text-center w-full mt-10 text-lg">
            No payments found.
          </Text>
        )}

        {/* --- Pagination Controls --- */}
        {totalPages > 1 && !isLoadingEffect && (
          <View className="flex-row justify-center items-center gap-6 mt-4 mb-10">
            <TouchableOpacity
              disabled={page <= 1}
              onPress={() => page > 1 && setPage(page - 1)}
              className={`px-6 py-2 rounded-full ${
                page <= 1
                  ? 'bg-gray-600 opacity-50'
                  : 'bg-[#C02628] active:bg-[#a11e1e]'
              }`}
            >
              <Text className="text-white text-lg font-semibold">Prev</Text>
            </TouchableOpacity>

            <Text className="text-white text-lg">
              Page {page} of {totalPages}
            </Text>

            <TouchableOpacity
              disabled={page >= totalPages}
              onPress={() => page < totalPages && setPage(page + 1)}
              className={`px-6 py-2 rounded-full ${
                page >= totalPages
                  ? 'bg-gray-600 opacity-50'
                  : 'bg-[#C02628] active:bg-[#a11e1e]'
              }`}
            >
              <Text className="text-white text-lg font-semibold">Next</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

export default Paymenthistory;
