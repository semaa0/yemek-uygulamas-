import { Animated, Pressable, StyleSheet, Text, View, Image } from 'react-native' // 1. Image react-native'den alındı
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Loading from './loading';
import MasonryList from '@react-native-seoul/masonry-list';
import { FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import CachedImage from '../helpers';

const Recipes = ({ categories, meals }) => {
  const navigation = useNavigation()

  return (
    <View className="mx-4 mt-4">
     
      <Text style={{ fontSize: hp(3) }} className="font-semibold text-neutral-600 mb-3">
        Tarifler
      </Text>
      
      <View>
        {
          categories.length === 0 || meals.length === 0 ? (
            <Loading size="large" className="mt-20" />
          ) : (
            <MasonryList 
              data={meals}
              numColumns={2}
              showsVerticalScrollIndicator={false} // Dikine liste olduğu için vertical yapıldı
              keyExtractor={(item) => item.idMeal} // 3. meals.name yerine item.name yapıldı
              renderItem={({ item, i }) => <RecipeCard item={item} index={i} navigation={navigation} />}
            />
          )
        }
      </View>
    </View>
  )
}

const RecipeCard = ({ item, index, navigation }) => {
  let isEven = index % 2 === 0
  return (
    <Animated.View entering={FadeInDown.delay(index * 100).duration(600).springify().damping(12)}>
      <Pressable
        style={{ width: "100%", paddingLeft: isEven ? 0 : 8, paddingRight: isEven ? 8 : 0 }}
        className="flex justify-center mb-4"
        onPress={() => navigation.navigate("RecipeDetail", { ...item })}
      >
      
      
      
       

          <CachedImage
          uri={ item.strMealThumb }
          style={{ width: "100%", height: index % 3 === 0 ? hp(25) : hp(35), borderRadius: 35 }}
          className="bg-black/5"
          sharedTransitionTag={item.strMeal}
        /> 
       
        <Text style={{ fontSize: hp(1.5) }} className="font-semibold text-neutral-600 ml-2 mt-1">
          {item.strMeal.length > 20 ?item.strMeal.slice(0,20) + "..." : item.strMeal
          }
        </Text>
      </Pressable>
    </Animated.View>
  )
}

export default Recipes
const styles = StyleSheet.create({})
