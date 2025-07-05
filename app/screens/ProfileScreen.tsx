import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

interface ProfileScreenProps {
  variant?: "default" | "detailed" | "social" | "posts"
}

export default function ProfileScreen({ variant = "default" }: ProfileScreenProps) {
  if (variant === "posts") {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerIcon}>←</Text>
          <Text style={styles.headerIcon}>⋯</Text>
        </View>

        <View style={styles.profileSection}>
          <View style={styles.avatar} />
          <Text style={styles.name}>Anna Sam Joe</Text>
          <Text style={styles.username}>@annasam</Text>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>1.5k</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>998</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>2.1k</Text>
              <Text style={styles.statLabel}>Recipes</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.postsGrid}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={styles.post} />
          ))}
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>←</Text>
        <Text style={styles.headerIcon}>⋯</Text>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatar} />
        <Text style={styles.name}>Anna Sam Joe</Text>
        <Text style={styles.username}>@annasam</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>1.5k</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>998</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>2.1k</Text>
            <Text style={styles.statLabel}>Recipes</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.comments}>
        {[1, 2].map((i) => (
          <View key={i} style={styles.comment}>
            <View style={styles.commentAvatar} />
            <View style={styles.commentContent}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentName}>John Doe</Text>
                <View style={styles.rating}>
                  <Text style={styles.star}>⭐</Text>
                  <Text style={styles.ratingText}>4.5</Text>
                </View>
              </View>
              <Text style={styles.commentText}>
                Great recipe! I love the taste and it's very easy to make. Thanks for sharing!
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    height: 300,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerIcon: {
    fontSize: 16,
    color: "#6b7280",
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: "#d1d5db",
    borderRadius: 20,
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 2,
  },
  username: {
    fontSize: 10,
    color: "#6b7280",
    marginBottom: 12,
  },
  stats: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 12,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 8,
    color: "#6b7280",
  },
  editButton: {
    backgroundColor: "#f97316",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  editButtonText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
  comments: {
    gap: 8,
  },
  comment: {
    flexDirection: "row",
    gap: 8,
  },
  commentAvatar: {
    width: 20,
    height: 20,
    backgroundColor: "#d1d5db",
    borderRadius: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 2,
  },
  commentName: {
    fontSize: 10,
    fontWeight: "600",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  star: {
    fontSize: 8,
  },
  ratingText: {
    fontSize: 8,
    color: "#6b7280",
  },
  commentText: {
    fontSize: 8,
    color: "#6b7280",
    lineHeight: 12,
  },
  postsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  post: {
    width: 32,
    height: 32,
    backgroundColor: "#f3f4f6",
    borderRadius: 6,
  },
})
