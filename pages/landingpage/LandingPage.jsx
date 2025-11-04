import React from 'react'
import { ScrollView, View } from 'react-native'
import HeroSection from '../../components/landingpage/HeroSection'
import Trendingmovieslanding from '../../components/landingpage/Trendingmovieslanding'
import FeatureGrid from '../../components/landingpage/FeatureGrid'
import FAQSection from '../../components/landingpage/FAQSection'

const LandingPage = ({ navigation }) => {
  console.log('LandingPage Rendered')

  return (
    <ScrollView className="flex-1 bg-[#712728]">
      <HeroSection navigation={navigation} />
      <Trendingmovieslanding />
      <FeatureGrid />
      <FAQSection />
    </ScrollView>
  )
}

export default LandingPage
