import { useVideoPlayer, VideoView } from "expo-video";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Post } from "@/types/types";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

type VideoItemProps = {
  post: Post;
  isActive: boolean;
};

const PostListItem = ({ post, isActive }: VideoItemProps) => {
  const player = useVideoPlayer(post.video_url, (player) => {
    player.loop = true;
    player.muted = true;
  });

  const [isPaused, setIsPaused] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      if (!player) return;
      if (isActive) player.play();

      return () => {
        if (player && isActive) {
          player.pause();
        }
      };
    }, [isActive, player])
  );

  const { height } = Dimensions.get("window");

  const handlePlayPause = () => {
    if (isPaused) {
      player.play();
    } else {
      player.pause();
    }
    setIsPaused(!isPaused);
  };

  return (
    <View style={{ height: height - 80 }}>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={handlePlayPause}
        activeOpacity={1}
      >
        <VideoView
          style={{ flex: 1 }}
          player={player}
          nativeControls={false}
          contentFit="cover"
        />
      </TouchableOpacity>

      <View style={styles.interactionBar}>
        <TouchableOpacity style={styles.interactionIcon} onPress={() => {}}>
          <Ionicons name="heart" size={33} color={"#fff"} />
          <Text style={styles.interactionText}>{post.nrOfLikes[0].count}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.interactionIcon} onPress={() => {}}>
          <Ionicons name="chatbubble" size={33} color={"#fff"} />
          <Text style={styles.interactionText}>
            {post.nrOfComments[0].count}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.interactionIcon} onPress={() => {}}>
          <Ionicons name="arrow-redo" size={33} color={"#fff"} />
          <Text style={styles.interactionText}>{post.nrOfShares[0].count}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.avatar} onPress={() => {}}>
          <Text style={styles["avatar-text"]}>
            {post.user?.username.at(0)?.toUpperCase()}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles["video-info"]}>
        <Text style={styles.username}>{post.user.username}</Text>
        <Text style={styles.description}>{post.description}</Text>
      </View>
    </View>
  );
};
export default PostListItem;

const styles = StyleSheet.create({
  interactionBar: {
    position: "absolute",
    right: 20,
    bottom: 20,
    alignItems: "center",
    gap: 25,
  },
  interactionIcon: {
    alignItems: "center",
    gap: 5,
  },
  interactionText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: 600,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  avatar: {
    width: 35,
    height: 35,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  "avatar-text": {
    fontSize: 25,
    fontWeight: "bold",
  },
  "video-info": {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 100,
    gap: 5,
  },
  username: {
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  description: {
    color: "#fff",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
