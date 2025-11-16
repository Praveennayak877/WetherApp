import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';
import { Shadow } from 'react-native-shadow-2';
import { Images } from '../assets/Images';

export default function PillCard(props) {
  const { children, item, index } = props;
  console.log('======',item);
  
  return (
    <Shadow distance={18} startColor={'#00000025'} offset={[0, 6]}>
        <View style={styles.container}>
      <View style={[styles.block]}>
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
        <View style={styles.dataView}>
        <Text style={styles.forcastDataTxt}>
          {item?.dt
            ? new Date(item.dt * 1000).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
              })
            : ''}
        </Text>
        <Image source={index ==0 ?Images.moonWithRain : Images.moonWithMidRain} style={styles.icons} />
        <Text style={styles.forcastDataTxt}>{item?.deg}°C</Text>
        </View>
      </View>
      </View>
    </Shadow>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: 44,
    overflow: 'hidden',                       // important so blur/gradients clip
    backgroundColor: '#2E335A',// faint base tint like glass
    borderWidth: 0.1,
    borderColor: 'rgba(255,255,255,0.16)',    // subtle outer stroke
    angle: 0,
    justifyContent:"center",
    alignContent:"center",
    width: 60,  
    height: 146,

    opacity: 1,
  },
  innerStroke: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 44,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.88)',    // inner ring (Figma overlay feel)
    opacity: 0.5,
  },
  container:{
    width: 564,
    height: 146,
    gap: 12,
    angle: 0,
    opacity: 1,
    marginLeft:20,
    position:"absolute",
    bottom:30,
    justifyContent:"center",
  },
  forcastDataTxt:{
    fontFamily: 'SF Pro Text',
    fontWeight: '600',
    fontStyle: 'normal',
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.5,
    color:"white",
    textAlign:"center"
  },
  icons:{    
    alignSelf:"center"
  },
  dataView:{
    gap:20
  }
});