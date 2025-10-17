import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveOfflineProperty = async (property) => {
  try {
    const saved = await getOfflineProperties();
    saved.push(property);
    await AsyncStorage.setItem('@offlineProperties', JSON.stringify(saved));
  } catch (error) {}
};

export const getOfflineProperties = async () => {
  try {
    const data = await AsyncStorage.getItem('@offlineProperties');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

export const saveOfflineVisit = async (visit) => {
  try {
    const saved = await getOfflineVisits();
    saved.push(visit);
    await AsyncStorage.setItem('@offlineVisits', JSON.stringify(saved));
  } catch (error) {}
};

export const getOfflineVisits = async () => {
  try {
    const data = await AsyncStorage.getItem('@offlineVisits');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};