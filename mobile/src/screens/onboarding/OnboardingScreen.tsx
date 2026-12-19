import { useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { AppText, Button, Screen, StatusBadge } from '../../components';
import type { RootScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { onboardingPages, type OnboardingPage } from './onboardingPages';

export function OnboardingScreen({
  navigation,
}: RootScreenProps<'Onboarding'>) {
  const { colors, radii, spacing } = useTheme();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<OnboardingPage>>(null);
  const [index, setIndex] = useState(0);

  const isLast = index === onboardingPages.length - 1;
  const finish = () => navigation.replace('Welcome');

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  const next = () => {
    if (isLast) {
      finish();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    setIndex(index + 1);
  };

  return (
    <Screen
      footer={
        <>
          <View
            style={[styles.dots, { gap: spacing.sm, marginBottom: spacing.lg }]}
          >
            {onboardingPages.map((page, i) => (
              <View
                key={page.key}
                style={[
                  styles.dot,
                  i === index && styles.dotActive,
                  {
                    borderRadius: radii.pill,
                    backgroundColor:
                      i === index ? colors.accent : colors.textMuted,
                  },
                ]}
              />
            ))}
          </View>
          <Button label={isLast ? 'Continue' : 'Next'} onPress={next} />
          <Button label="Skip" variant="ghost" onPress={finish} />
        </>
      }
    >
      <FlatList
        ref={listRef}
        data={onboardingPages}
        keyExtractor={item => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumEnd}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        style={{ marginHorizontal: -spacing.xl }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.page,
              { width, paddingHorizontal: spacing.xl, gap: spacing.lg },
            ]}
          >
            <AppText variant="overline" color="accent">
              {item.overline}
            </AppText>
            <AppText variant="display">{item.title}</AppText>
            <AppText color="textSecondary">{item.body}</AppText>
            <StatusBadge status={item.status} />
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center' },
  dot: { height: 6, width: 6 },
  dotActive: { width: 24 },
});
