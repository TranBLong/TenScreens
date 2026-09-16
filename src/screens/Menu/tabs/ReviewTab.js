import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './TabStyles';

const REVIEWS_DATA = [
    {
        id: '1',
        name: 'Rocks Velkeinjen',
        date: '10 Feb',
        rating: 4,
        avatar: require('../../../../assets/images/home/menu/myprofile/avatareventprofile.png'),
        comment:
            'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
    {
        id: '2',
        name: 'Angelina Zolly',
        date: '10 Feb',
        rating: 5,
        avatar: require('../../../../assets/images/home/menu/myprofile/avatareventprofile.png'),
        comment:
            'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
    {
        id: '3',
        name: 'Zenifero Bolex',
        date: '10 Feb',
        rating: 5,
        avatar: require('../../../../assets/images/home/menu/myprofile/avatareventprofile.png'),
        comment:
            'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
];

const ReviewTab = () => {
    return (
        /* 1. Cuộn riêng danh sách Review */
        <ScrollView
            style={{ maxHeight: 400 }}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={false}
        >
            <View style={[styles.tabContainer, styles.reviewList]}>
                {REVIEWS_DATA.map((item) => (
                    <View key={item.id} style={styles.reviewCard}>
                        {/* 2. Đặt Avatar bên trái, toàn bộ nội dung còn lại vào khối bên phải */}
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                            {/* Avatar bên trái */}
                            <Image
                                source={
                                    typeof item.avatar === 'string'
                                        ? { uri: item.avatar }
                                        : item.avatar
                                }
                                style={styles.reviewerAvatar}
                            />

                            {/* Cột thông tin bên phải Avatar */}
                            <View style={{ flex: 1, marginLeft: 12 }}>
                                {/* Hàng chứa Tên + Ngày */}
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                    <Text style={styles.reviewerName}>{item.name}</Text>
                                    <Text style={styles.reviewDate}>{item.date}</Text>
                                </View>

                                {/* Đánh giá Sao */}
                                <View style={[styles.starsRow, { marginBottom: 6 }]}>
                                    {[...Array(item.rating)].map((_, index) => (
                                        <Ionicons
                                            key={index}
                                            name="star"
                                            size={16}
                                            color="#FFD700"
                                            style={{ marginRight: 2 }}
                                        />
                                    ))}
                                </View>

                                {/* Nội dung Comment */}
                                <Text style={styles.reviewText}>{item.comment}</Text>
                            </View>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};

export default ReviewTab;