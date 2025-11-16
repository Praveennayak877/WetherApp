import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';
import { Shadow } from 'react-native-shadow-2';

export default function GlassModalBackground({ style, children }) {
  return (
    <Shadow distance={18} startColor={'#00000025'} offset={[0, 6]}>
          
      <View style={[styles.block, style]}>
      <View style={styles.tabsView}>
        <Text style={styles.forecastTxt}>Hourly Forecast</Text>
        <Text style={styles.forecastTxt}>Weekly Forecast</Text>
        </View>
        <View style={styles.bottomLine} />
        {/* <View style={styles.borderBottom} /> */}
        <LinearGradient
          colors={['#2E335A', '#1C1B33']}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        

        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="materialDark"
          blurAmount={50}
          reducedTransparencyFallbackColor="rgba(30,28,51,0.5)"
        />

        <LinearGradient
          colors={['#2E335A', '#1C1B33']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.35 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />

        <View pointerEvents="none" style={styles.innerStroke} />

        {children}
      </View>
    </Shadow>
  );
}

const styles = StyleSheet.create({
  block: {
    width: 410,
    height: 402,
    borderRadius: 44,
    overflow: 'hidden',                       // important so blur/gradients clip
    backgroundColor: '#2E335A',// faint base tint like glass
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',    // subtle outer stroke
    opacity:0.9,
    angle: 0,
    justifyContent:"center",
    alignContent:"center"
    
  },
  innerStroke: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 44,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.88)',    // inner ring (Figma overlay feel)
    opacity: 0.5,
  },
  tabsView:{
    height:49,
    width: 410,
    zIndex:999,
    bottom:0,
    position:"absolute",
    top:0,
    flexDirection:"row",
    justifyContent:"space-between",
    width:300,
    alignSelf:"center",
  },
  forecastTxt:{
    color:"#EBEBF599",
    fontFamily: 'SFProText-Semibold',
    fontWeight: '600',
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.5,
    paddingTop:30
  },
  borderBottom:{
    borderWidth:1,
    borderColor:"red"
  },
  bottomLine:{
    borderWidth:1,
    borderColor:"2E335A",
    width:400,
    zIndex:999,
    bottom:95,
    opacity:0.2
  }
});
