import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

interface Star {
  x: number;
  y: number;
  size: number;
  anim: Animated.Value;
  delay: number;
  opacity: number;
}

function createStars(count: number): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 0.5 + Math.random() * 2.5,
      anim: new Animated.Value(0),
      delay: Math.random() * 4000,
      opacity: 0.15 + Math.random() * 0.55,
    });
  }
  return stars;
}

export default function StarryBackground() {
  const starsRef = useRef<Star[]>(createStars(50));

  useEffect(() => {
    const animations = starsRef.current.map((star) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(star.delay),
          Animated.timing(star.anim, {
            toValue: 1,
            duration: 1800 + Math.random() * 2200,
            useNativeDriver: true,
          }),
          Animated.timing(star.anim, {
            toValue: 0,
            duration: 1800 + Math.random() * 2200,
            useNativeDriver: true,
          }),
        ]),
      );
    });

    Animated.parallel(animations).start();

    return () => {
      animations.forEach((a) => a.stop());
    };
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {starsRef.current.map((star, i) => (
        <Animated.View
          key={i}
          style={[
            styles.star,
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              borderRadius: star.size / 2,
              opacity: star.anim.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
              }),
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  star: {
    position: 'absolute',
    backgroundColor: COLORS.gold,
  },
});
