import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TodoInstructionsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#000000', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="checkmark.circle.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">To-Do List Guide</ThemedText>
      </ThemedView>
      <ThemedText>
        Коротка інструкція, як користуватись додатком для керування завданнями.
      </ThemedText>

      <Collapsible title="Додавання завдання">
        <ThemedText>
          1. У полі вводу введіть текст завдання.{"\n"}
          2. Натисніть кнопку <ThemedText type="defaultSemiBold">"Додати"</ThemedText>.{"\n"}
          3. Завдання з’явиться у списку нижче.
        </ThemedText>
      </Collapsible>

      <Collapsible title="Відмітка виконання">
        <ThemedText>
          Натисніть на текст завдання, щоб позначити його виконаним.{"\n"}
          Виконані завдання відображаються із закресленим текстом.
        </ThemedText>
      </Collapsible>

      <Collapsible title="Видалення завдання">
        <ThemedText>
          Натисніть червону кнопку <ThemedText type="defaultSemiBold">"X"</ThemedText> справа, щоб видалити завдання зі списку.
        </ThemedText>
      </Collapsible>

      {Platform.select({
        ios: (
          <Collapsible title="Анімації та оформлення">
            <ThemedText>
              Ви можете додати анімацію появи та зникнення завдань за допомогою{" "}
              <ThemedText type="defaultSemiBold">react-native-reanimated</ThemedText>,
              або змінити дизайн списку під свій стиль.
            </ThemedText>
          </Collapsible>
        ),
      })}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
