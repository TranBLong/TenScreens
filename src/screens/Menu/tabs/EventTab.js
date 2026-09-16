import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import styles from './TabStyles';

const EVENTS_DATA = [
    {
        id: '1',
        date: '1ST MAY- SAT -2:00 PM',
        title: 'A virtual evening of smooth jazz',
        image: require('../../../../assets/images/home/mainscreens/search/Jazz.png'),
    },
    {
        id: '2',
        date: '1ST MAY- SAT -2:00 PM',
        title: 'Jo malone london’s mother’s day',
        image: require('../../../../assets/images/home/mainscreens/handmotherandson.png'),
    },
    {
        id: '3',
        date: '1ST MAY- SAT -2:00 PM',
        title: "Women's leadership conference",
        image: require('../../../../assets/images/home/mainscreens/search/WomensLeadership.png'),
    },
    {
        id: '4',
        date: '1ST MAY- SAT -2:00 PM',
        title: "International kids safe parents night out",
        image: require('../../../../assets/images/home/mainscreens/search/InternationalKidsSafe.png'),
    },
    {
        id: '5',
        date: '1ST MAY- SAT -2:00 PM',
        title: "International gala music festival",
        image: require('../../../../assets/images/home/mainscreens/search/GalaMusicFestival.png'),
    },
];

const EventTab = ({ navigation }) => {
    return (
        <ScrollView
            style={{ maxHeight: 400 }} // Giới hạn chiều cao danh sách để chỉ cuộn trong khoảng này
            nestedScrollEnabled={true} // Giúp cuộn mượt khi nằm trong ScrollView cha của Profile
            showsVerticalScrollIndicator={false}
        >
            <View style={[styles.tabContainer, styles.eventList]}>
                {EVENTS_DATA.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.eventCard}
                        activeOpacity={0.8}
                        onPress={() =>
                            navigation?.navigate?.('EventDetails', { eventData: item })
                        }
                    >
                        <Image
                            source={
                                typeof item.image === 'string'
                                    ? { uri: item.image }
                                    : item.image
                            }
                            style={styles.eventImage}
                        />
                        <View style={styles.eventInfo}>
                            <Text style={styles.eventDate}>{item.date}</Text>
                            <Text style={styles.eventTitle} numberOfLines={2}>
                                {item.title}
                            </Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
};

export default EventTab;