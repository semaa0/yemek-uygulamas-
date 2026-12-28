import { StyleSheet, Text, View, ScrollView, Image, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { BellIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import Categories from '../components/categories';
import Recipes from '../components/recipes';
import axios from 'axios';

const HomeScreen = () => {
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState("Beef")
  const [meals, setMeals] = useState([])

  // 1. Sayfa ilk açıldığında SADECE kategorileri getiriyoruz
  useEffect(() => {
    getCategories()
  }, [])

  // 2. Aktif kategori her değiştiğinde otomatik çalışan korumalı useEffect
  useEffect(() => {
    if (activeCategory) {
      const cleanCategory = activeCategory.trim();
      getRecipes(cleanCategory);
    }
  }, [activeCategory]) // Asenkron yarışı önlemek için activeCategory değişimini izler

  // Kategorileri alma fonksiyonu (Tamamen Axios Yapısı)
  const getCategories = async () => {
    try {
      // Hem axios yapısına döndük hem de resim kilitlenme hatasını engellemek için responseType ekledik
      const response = await axios.get("", {
        responseType: 'json'
      });
      
      // Axios'ta veri her zaman response.data içinde gelir
      if (response && response.data && response.data.categories) {
        setCategories(response.data.categories)
      }
    } catch (error) {
      console.log("Kategori çekme hatası:", error.message)
    }
  }

  // Tarifleri alma fonksiyonu (Tamamen Axios Yapısı)
  const getRecipes = async (category = "Beef") => {
    try {
      // Hem axios yapısına döndük hem de resim kilitlenme hatasını engellemek için responseType ekledik
      const response = await axios.get(`h`, {
        responseType: 'json'
      });
      
      // Axios'ta veri her zaman response.data içinde gelir
      if (response && response.data && response.data.meals) {
        setMeals(response.data.meals)
      } else {
        console.log(`API ${category} için veri bulamadı ve null döndü.`);
        setMeals([]) 
      }
    } catch (error) {
      console.log("Tarif çekme hatası:", error.message)
      setMeals([])
    }
  }

  // Değişen kategori için fonksiyon
  const handleChangeCategory = category => {
    setMeals([]); // Önce eski yemek listesini sıfırla (Çakışmayı önler)
    setActiveCategory(category); // Aktif kategoriyi seç (Bu işlem yukarıdaki useEffect'i tetikler)
  }

  return (
    <View className="flex-1 bg-amber-100">
      <StatusBar barStyle="dark-content" />
      <ScrollView 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 50,
          paddingTop: hp(6),
          gap: 2
        }}
      >
        {/* Avatar Alanı */}
        <View className="mx-4 flex-row justify-between items-center mb-2">
          <Image 
            source={require("../../assets/images/avatar.png")} 
            style={{ height: hp(8), width: hp(8) }}
            className="rounded-full overflow-hidden"
          />
          <BellIcon size={hp(4)} color="gray" />
        </View>

        {/* Karşılama Alanı */}
        <View className="mx-4 space-y-2 mb-2">
          <Text style={{ fontSize: hp(1.7) }} className="text-neutral-600">Selam </Text>
          <View>
            <Text style={{ fontSize: hp(3.8) }} className="font-semibold text-neutral-600">Kendi Yemeğini Yap </Text>
          </View>
          <Text style={{ fontSize: hp(3.8) }} className="font-semibold text-neutral-600">
            <Text className="flex-row text-amber-500">Evde</Text> Kal
          </Text>
        </View>

        {/* Arama Alanı */}
        <View className="bg-white mx-4 flex-row items-center rounded-full p-1">
          <TextInput
            placeholder='Tarif için ara...'
            placeholderTextColor="gray"
            style={{ fontSize: hp(1.7), height: hp(5) }}
            className="flex-1 text-base pl-3 tracking-wider"
          />
          <View className="bg-white rounded-full p-3">
            <MagnifyingGlassIcon size={hp(2.5)} strokeWidth={3} color={"gray"} />
          </View>
        </View>

        {/* Kategoriler */}
        <View>
          {categories.length > 0 && (
            <Categories 
              categories={categories} 
              activeCategory={activeCategory} 
              setActiveCategory={handleChangeCategory} 
            />
          )}
        </View>

        {/* Tarifler */}
        <Recipes categories={categories} meals={meals} /> 
      </ScrollView>
    </View>
  )
}

export default HomeScreen
const styles = StyleSheet.create({})


