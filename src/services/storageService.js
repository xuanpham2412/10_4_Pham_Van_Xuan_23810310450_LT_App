import AsyncStorage from "@react-native-async-storage/async-storage";

// Hàm Lưu dữ liệu
export const saveData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.log(`Lỗi lưu dữ liệu [${key}]:`, error);
  }
};

// Hàm Đọc dữ liệu
export const loadData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.log(`Lỗi nạp dữ liệu [${key}]:`, error);
    return null;
  }
};

// Hàm Xóa dữ liệu
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.log(`Lỗi xóa dữ liệu [${key}]:`, error);
  }
};
