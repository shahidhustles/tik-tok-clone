import { Dimensions, FlatList, Text, View, ViewToken } from "react-native";
import React, { Component, useRef, useState } from "react";
import PostListItem from "@/components/post-list-item";
import posts from "@assets/data/posts.json";

export default function Home() {
  const { height } = Dimensions.get("window");
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0]?.index || 0);
      }
    }
  );

  console.log(currentIndex);
  return (
    <View>
      <FlatList
        showsVerticalScrollIndicator={false}
        snapToInterval={height - 80}
        decelerationRate={"fast"}
        disableIntervalMomentum
        onViewableItemsChanged={onViewableItemsChanged.current}
        data={posts}
        renderItem={({ item, index }) => (
          <PostListItem
            post={item}
            isActive={currentIndex === index ? true : false}
          />
        )}
      />
    </View>
  );
}
