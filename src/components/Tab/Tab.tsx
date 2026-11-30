import { Pressable, Text, View } from 'react-native';
import { styles } from './Tab.styles';

type TabProps = {
  tabs: { id: string; label: string }[];
  selectedTab?: string;
  onSelectTab?: (tab: string) => void;
};

export function Tab({ tabs, selectedTab, onSelectTab }: TabProps) {
  const initialSelectedTab = selectedTab || tabs[0].id;

  return (
    <View accessibilityRole="tablist" style={styles.track}>
      {tabs.map(tab => {
        const isSelected = tab.id === initialSelectedTab;

        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelectTab?.(tab.id)}
            style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
          >
            {isSelected ? <View style={styles.highlight} /> : null}
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
