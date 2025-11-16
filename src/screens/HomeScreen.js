import { Alert, FlatList, Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Images } from '../assets/Images';
import { Shadow } from 'react-native-shadow-2';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';
import GlassModalBackground from '../components/GlassModalBackground.jsx'
import PillCard from "../components/PillCards.jsx";
import {fetchWeatherByCoords} from '../API/api.js'

const HomeScreen = () => {

  const [weatherData, setWeatherData] = useState([])

  const DATA ={
    "city": {
          "id": 3163858,
          "name": "Zocca",
          "coord": {
            "lon": 10.99,
            "lat": 44.34
          },
          "country": "IT",
          "population": 4593,
          "timezone": 7200
        },
    "cod": "200",
    "message": 0.0582563,
    "cnt": 7,
    "list": [
      {
        "city": {
          "id": 3163858,
          "name": "Zocca",
          "coord": {
            "lon": 10.99,
            "lat": 44.34
          },
          "country": "IT",
          "population": 4593,
          "timezone": 7200
        },
        "dt": 1661857200,
        "sunrise": 1661834187,
        "sunset": 1661882248,
        "temp": {
          "day": 299.66,
          "min": 288.93,
          "max": 299.66,
          "night": 290.31,
          "eve": 297.16,
          "morn": 288.93
        },
        "feels_like": {
          "day": 299.66,
          "night": 290.3,
          "eve": 297.1,
          "morn": 288.73
        },
        "pressure": 1017,
        "humidity": 44,
        "weather": [
          {
            "id": 500,
            "main": "Rain",
            "description": "light rain",
            "icon": "10d"
          }
        ],
        "speed": 2.7,
        "deg": 209,
        "gust": 3.58,
        "clouds": 53,
        "pop": 0.7,
        "rain": 2.51
      },
      {
        "city": {
          "id": 3163858,
          "name": "Zocca",
          "coord": {
            "lon": 10.99,
            "lat": 44.34
          },
          "country": "IT",
          "population": 4593,
          "timezone": 7200
        },
        "dt": 1661943600,
        "sunrise": 1661920656,
        "sunset": 1661968542,
        "temp": {
          "day": 295.76,
          "min": 287.73,
          "max": 295.76,
          "night": 289.37,
          "eve": 292.76,
          "morn": 287.73
        },
        "feels_like": {
          "day": 295.64,
          "night": 289.45,
          "eve": 292.97,
          "morn": 287.59
        },
        "pressure": 1014,
        "humidity": 60,
        "weather": [
          {
            "id": 500,
            "main": "Rain",
            "description": "light rain",
            "icon": "10d"
          }
        ],
        "speed": 2.29,
        "deg": 215,
        "gust": 3.27,
        "clouds": 66,
        "pop": 0.82,
        "rain": 5.32
      },
      {
        "city": {
          "id": 3163858,
          "name": "Zocca",
          "coord": {
            "lon": 10.99,
            "lat": 44.34
          },
          "country": "IT",
          "population": 4593,
          "timezone": 7200
        },
        "dt": 1662030000,
        "sunrise": 1662007126,
        "sunset": 1662054835,
        "temp": {
          "day": 293.38,
          "min": 287.06,
          "max": 293.38,
          "night": 287.06,
          "eve": 289.01,
          "morn": 287.84
        },
        "feels_like": {
          "day": 293.31,
          "night": 287.01,
          "eve": 289.05,
          "morn": 287.85
        },
        "pressure": 1014,
        "humidity": 71,
        "weather": [
          {
            "id": 500,
            "main": "Rain",
            "description": "light rain",
            "icon": "10d"
          }
        ],
        "speed": 2.67,
        "deg": 60,
        "gust": 2.66,
        "clouds": 97,
        "pop": 0.84,
        "rain": 4.49
      },
      ]
  }

  useEffect(() => {
    const Latitude = '22.719568';
    const Longitude = '75.857727';

    const getWeatherData = async () => {
      try {
        let response = await fetchWeatherByCoords(Latitude, Longitude);
        // setWeatherData(response)
        console.log('response check ===', response);
      } catch (error) {
        console.error('Error fetching weather:', error);
      }
    };

    getWeatherData();
  }, [])
  

  return (
    <View style={styles.container}>
      <ImageBackground source={Images.homeBg} style={styles.background}>
        <View style={styles.content}>
          <Text style={styles.textCity}>{DATA?.city?.name}</Text>
          <Text style={styles.textTemperature}>22°C</Text>
          <View style={styles.textTemperaturesummaryContainer}>
            <Text style={styles.textTemperaturesummary}>
              Mostly Clear H:24° L:18°
            </Text>
          </View>
        </View>
        <Image source={Images.house} style={styles.house} />
        <View style={styles.forecastContainer}>
       <GlassModalBackground>
        <View style={{ flexDirection: 'row', gap: 72,marginTop:100 }}>
          {DATA && DATA?.list?.map((item, index) => (
            <PillCard item={item} index={index} />
          ))}
        </View>
       </GlassModalBackground>
        </View>
      </ImageBackground>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    resizeMode: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  house: {
    width: 390,
    height: 390,
    angle: 0,
    opacity: 1,
    left: 0,
  },
  textCity: {
    fontFamily: 'SFProDisplay-Regular',
    fontWeight: '400',
    fontSize: 34,
    // lineHeight: 41,
    letterSpacing: 0.37,
    textAlign: 'center',
    color: 'white',
  },
  textTemperature: {
    fontFamily: 'SFProDisplay-Thin',
    fontWeight: '200',
    fontSize: 96,
    // lineHeight: 70,
    letterSpacing: 0.37,
    textAlign: 'center',
    color: 'white',
  },
  textTemperaturesummary: {
    fontFamily: 'SFProDisplay-Semibold',
    fontWeight: '600',
    fontSize: 20,
    // lineHeight: 24,
    letterSpacing: 0.38,
    textAlign: 'center',
    color: 'white',
  },
  textTemperaturesummaryContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forecastContainer: {
    top: 550,
    position: 'absolute',
  },
  forecast: {
    width: '100%',
    height: 402,
    borderRadius: 44,
    angle: 0,
    opacity: 1,
    top: 550,
    position: 'absolute',
    backgroundColor: 'red',

    // base glass tint + stroke
    // backgroundColor: 'rgba(255,255,255,0.06)',
    // borderWidth: 1,
    // borderColor: 'rgba(255,255,255,0.18)',
  },
  innerStroke: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    opacity: 0.6,
  },

  // soft corner darkening for depth (optional)
  vignette: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 40,
  },
 
});
