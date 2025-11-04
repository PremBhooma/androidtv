// import React from 'react'
// import { View, Text } from 'react-native'

// const faqs = [
//   {
//     question: 'How much does Book My Theatre?',
//     answer:
//       'Book My Theatre (BMT) is a global, patent-protected digital streaming platform that empowers users to earn by sharing films and filmmakers to earn fairly for every view. It’s a hybrid model combining streaming, affiliate marketing, and smart revenue-sharing.',
//   },
//   {
//     question: 'How much does Book My Theatre?',
//     answer:
//       'Book My Theatre (BMT) is a global, patent-protected digital streaming platform that empowers users to earn by sharing films and filmmakers to earn fairly for every view. It’s a hybrid model combining streaming, affiliate marketing, and smart revenue-sharing.',
//   },
//   {
//     question: 'How much does Book My Theatre?',
//     answer:
//       'Book My Theatre (BMT) is a global, patent-protected digital streaming platform that empowers users to earn by sharing films and filmmakers to earn fairly for every view. It’s a hybrid model combining streaming, affiliate marketing, and smart revenue-sharing.',
//   },
// ]

// const FAQSection = () => {
//   console.log('FAQSection Rendered')

//   return (
//     <View className="mt-8 px-6 mb-8">
//       <Text className="text-white text-[22px] font-bold mb-4">
//         Frequently Asked Questions
//       </Text>

//       {faqs.map((faq, idx) => (
//         <View
//           key={idx}
//           className="bg-[#3a1a1a] rounded-xl p-4 mb-3"
//         >
//           <Text className="text-[#ffcc00] text-base font-bold mb-1.5">
//             {faq.question}
//           </Text>
//           <Text className="text-white/50 text-sm">{faq.answer}</Text>
//         </View>
//       ))}
//     </View>
//   )
// }

// export default FAQSection


import React from "react";
import { View, Text, ScrollView } from "react-native";
import Sectionheading from "../shared/Sectionheading";

const faqs = [
  {
    question: "What is Book My Theatre?",
    answer:
      "Book My Theatre (BMT) is a digital streaming and movie-sharing platform designed for global audiences and creators.",
  },
  {
    question: "How can I earn money on Book My Theatre?",
    answer:
      "You can earn by sharing movies using your referral link. You get a commission when someone watches through your link.",
  },
  {
    question: "Is Book My Theatre free to use?",
    answer:
      "Yes, registration is free. Some premium movies require a one-time payment or rent.",
  },
  {
    question: "Do I need a subscription to watch movies?",
    answer:
      "No monthly subscription — you only pay for what you watch.",
  },
  {
    question: "How do filmmakers earn from Book My Theatre?",
    answer:
      "Filmmakers receive fair revenue every time their movie is watched on the platform.",
  },
  {
    question: "Can I upload my own movie?",
    answer:
      "Yes, verified creators can upload films through the BMT Creator Portal.",
  },
  {
    question: "What types of movies are available?",
    answer:
      "BMT offers regional, independent, short films, and global cinema across genres.",
  },
  {
    question: "Is Book My Theatre available worldwide?",
    answer:
      "Yes, it's a global platform with localized recommendations and payments.",
  },
  {
    question: "Does BMT support multiple languages?",
    answer:
      "Yes, users can browse and stream content in multiple languages.",
  },
  {
    question: "How is BMT different from other OTT platforms?",
    answer:
      "BMT combines streaming, affiliate earnings, and fair creator payouts.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Yes, all payments are processed via secure, encrypted gateways.",
  },
  {
    question: "Can I watch offline?",
    answer:
      "Currently, offline downloads are not supported but streaming is seamless.",
  },
  {
    question: "How do I become an affiliate?",
    answer:
      "Sign up, verify, and start sharing referral links to earn instantly.",
  },
  {
    question: "Can I watch on my Smart TV?",
    answer:
      "Yes! BMT supports Android TV, Firestick, and web browsers.",
  },
  {
    question: "Does BMT have subtitles?",
    answer:
      "Yes, most titles have subtitles, and more languages are coming soon.",
  },
  {
    question: "Is there an age restriction on content?",
    answer:
      "Some content is restricted by age. Parental guidance is advised.",
  },
  {
    question: "Can I share movies with my friends?",
    answer:
      "Yes! Share your link and earn rewards for every successful watch.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can email support@bookmytheatre.com or use the Help section in-app.",
  },
  {
    question: "Can I request a refund?",
    answer:
      "Refunds are handled on a case-by-case basis per the refund policy.",
  },
  {
    question: "Does Book My Theatre work on all devices?",
    answer:
      "Yes, you can use BMT on mobile, web, and TV platforms.",
  },
  {
    question: "Is Book My Theatre legal and safe?",
    answer:
      "Absolutely. BMT is fully licensed, secure, and respects creator rights.",
  },
];

const FAQSection = () => {
  // Split FAQs into two columns
  const mid = Math.ceil(faqs.length / 2);
  const leftColumn = faqs.slice(0, mid);
  const rightColumn = faqs.slice(mid);

  return (
    <ScrollView className="bg-[#712728] py-10 px-6">
      
      <Sectionheading title="Frequently Asked Questions" />

      <View className="flex-row justify-between flex-wrap">
        {/* Left Column */}
        <View className="w-[48%]">
          {leftColumn.map((faq, idx) => (
            <View
              key={idx}
              className="bg-[#000] border border-[#B54445] rounded-2xl p-4 mb-4 flex-row"
            >
              {/* Number Circle */}
              <View className=" w-7 h-7 rounded-full items-center justify-center mr-3">
                <Text className="text-[#FFD700]/70 font-bold">
                  {idx + 1}
                </Text>
              </View>

              {/* Text Content */}
              <View className="flex-1">
                <Text className="text-[#FFD700]/70 text-base font-semibold mb-2">
                  {faq.question}
                </Text>
                <Text className="text-white text-sm leading-5">
                  {faq.answer}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Right Column */}
        <View className="w-[48%]">
          {rightColumn.map((faq, idx) => (
            <View
              key={idx + mid}
              className="bg-[#000] border border-[#B54445] rounded-2xl p-4 mb-4 flex-row"
            >
              {/* Number Circle */}
              <View className="w-7 h-7 rounded-full items-center justify-center mr-3">
                <Text className="text-[#FFD700]/70 font-bold">
                  {idx + mid + 1}
                </Text>
              </View>

              {/* Text Content */}
              <View className="flex-1">
                <Text className="text-[#FFD700]/70 text-base font-semibold mb-2">
                  {faq.question}
                </Text>
                <Text className="text-white text-sm leading-5">
                  {faq.answer}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default FAQSection;

