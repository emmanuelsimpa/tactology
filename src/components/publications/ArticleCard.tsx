import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { format, parseISO } from 'date-fns';
import { Publication } from '../../types';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

interface ArticleCardProps {
  publication: Publication;
  onPress?: (publication: Publication) => void;
}

/**
 * Article card for the Publications feed.
 * Matches Figma: hero image, tag row, title, description, author chip + metadata.
 */
const ArticleCard: React.FC<ArticleCardProps> = ({ publication, onPress }) => {
  const formattedDate = format(parseISO(publication.publishedAt), 'd MMM yyyy');

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(publication)}
      activeOpacity={0.9}
    >
      {/* Hero image */}
      <Image
        source={{ uri: publication.imageUrl }}
        style={styles.heroImage}
        resizeMode="cover"
      />

      <View style={styles.content}>
        {/* Tags */}
        <View style={styles.tagRow}>
          {publication.tags.map((tag) => (
            <Badge key={tag.id} label={tag.label} color={tag.color} />
          ))}
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>
          {publication.title}
        </Text>

        {/* Description */}
        <Text style={styles.description} numberOfLines={2}>
          {publication.description}
        </Text>

        {/* Author + metadata row */}
        <View style={styles.metaRow}>
          <Avatar uri={publication.author.avatarUrl} size={28} />
          <Text style={styles.authorName}>{publication.author.name}</Text>
          <View style={styles.metaDivider} />
          <Text style={styles.metaText}>{formattedDate}</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{publication.readTimeMinutes}mins</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  heroImage: {
    width: '100%',
    height: 180,
    backgroundColor: Colors.border,
  },
  content: {
    padding: 16,
    gap: 8,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    lineHeight: Typography.size.md * 1.4,
  },
  description: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: Typography.size.sm * 1.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  authorName: {
    fontSize: Typography.size.sm,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
    flex: 1,
  },
  metaDivider: {
    // spacer handled by gap
  },
  metaText: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textMuted,
  },
});

export default ArticleCard;
