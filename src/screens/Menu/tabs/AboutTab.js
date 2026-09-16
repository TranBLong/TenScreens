import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import styles from './TabStyles';

const INTERESTS = [
    { id: '1', label: 'Games Online', bg: '#6B7AFF' },
    { id: '2', label: 'Concert', bg: '#F0635A' },
    { id: '3', label: 'Music', bg: '#F59762' },
    { id: '4', label: 'Art', bg: '#7D3CFF' },
    { id: '5', label: 'Movie', bg: '#29D697' },
    { id: '6', label: 'Others', bg: '#00D2FF' },
];

const AboutTab = ({ isMyProfile = true }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const fullText =
        'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.';

    return (
        <View style={styles.tabContainer}>
            {/* Mới chỉ có My Profile hiển thị tiêu đề "About Me", Organizer hiển thị trực tiếp đoạn văn */}
            {isMyProfile && <Text style={styles.sectionTitle}>About Me</Text>}

            <Text style={styles.aboutText}>
                {isExpanded ? fullText : `${fullText.slice(0, 100)}... `}
                <Text
                    style={styles.readMoreText}
                    onPress={() => setIsExpanded(!isExpanded)}
                >
                    {isExpanded ? ' Read Less' : ' Read More'}
                </Text>
            </Text>

            {/* Phần danh sách Sở thích (Interest) - Thường hiển thị ở My Profile */}
            {isMyProfile && (
                <>
                    <View style={styles.interestHeader}>
                        <Text style={styles.sectionTitle}>Interest</Text>
                        <TouchableOpacity style={styles.changeBtn} activeOpacity={0.7}>
                            <Feather name="edit-2" size={12} color="#5669FF" />
                            <Text style={styles.changeBtnText}>CHANGE</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.interestContainer}>
                        {INTERESTS.map((item) => (
                            <View
                                key={item.id}
                                style={[styles.interestPill, { backgroundColor: item.bg }]}
                            >
                                <Text style={styles.interestLabel}>{item.label}</Text>
                            </View>
                        ))}
                    </View>
                </>
            )}
        </View>
    );
};

export default AboutTab;