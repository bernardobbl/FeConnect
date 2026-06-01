import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const TABS = [
  { name: 'Início',   icon: 'home',    iconOff: 'home-outline'    },
  { name: 'Explorar', icon: 'compass', iconOff: 'compass-outline' },
  { name: 'Criar',    icon: 'add',     iconOff: 'add',  special: true },
  { name: 'Bíblia',   icon: 'book',    iconOff: 'book-outline'    },
  { name: 'Perfil',   icon: 'person',  iconOff: 'person-outline'  },
];

const BLUE = '#2563EB';
const GRAY = '#9CA3AF';

export default function BottomTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || 8 }]}>
      {TABS.map((tab, index) => {
        const isFocused = state.index === index;
        const color = isFocused ? BLUE : GRAY;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: state.routes[index].key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(state.routes[index].name);
          }
        };

        if (tab.special) {
          return (
            <TouchableOpacity
              key={tab.name}
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.tabItem}
            >
              <View style={[styles.createBtn, isFocused && styles.createBtnActive]}>
                <Ionicons name="add" size={28} color="#FFFFFF" />
              </View>
              <Text style={[styles.label, { color }]}>{tab.name}</Text>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={onPress}
            activeOpacity={0.7}
            style={styles.tabItem}
          >
            <Ionicons
              name={isFocused ? tab.icon : tab.iconOff}
              size={24}
              color={color}
            />
            <Text style={[styles.label, { color }]}>{tab.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 3,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  createBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#93C5FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -8,
  },
  createBtnActive: {
    backgroundColor: '#2563EB',
  },
});
