<template>
  <view class="noticeLayout" v-if="notice">
    <view class="title">
      <view class="tag">
        <uni-tag inverted text="置顶" type="error" v-if="notice.isTop == 1" />
      </view>
      <view class="font">{{ notice.title }}</view>
    </view>
    <view class="info">
      <view class="item">{{ notice.adminName }}</view>
      <view class="item">
        {{ notice.createTime }}
      </view>
    </view>
    <view class="content">
      <!-- rich-text 富⽂本 -->
      <rich-text :nodes="notice.content"></rich-text>
    </view>
  </view>
</template>
<script setup>
import { ref } from 'vue'
import { getNoticeById } from '@/service/notice'
import { onLoad } from '@dcloudio/uni-app'
// 接收前⼀个⻚⾯传递的参数
const query = defineProps({
  id: {
    type: Number,
    required: true,
  },
})

// 封装获取公告详情数据的函数
const getNoticeInfo = async () => {
  const res = await getNoticeById(query.id)
  if (res.code == 0) {
    notice.value = res.data
  }
}
let notice = ref()
// ⻚⾯初始化完成的时候加载数据
onLoad(() => getNoticeInfo())
</script>
<style lang="scss" scoped>
.noticeLayout {
  padding: 30rpx;
  .title {
    font-size: 40rpx;
    color: #111;
    line-height: 1.6em;
    padding-bottom: 30rpx;
    display: flex;
    align-items: center;
    .tag {
      transform: scale(0.8);
      transform-origin: left center;
      flex-shrink: 0;
    }
    .font {
      padding-left: 6rpx;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  .info {
    display: flex;
    align-items: center;
    color: #999;
    font-size: 28rpx;
    .item {
      padding-right: 20rpx;
    }
  }
  .content {
    padding: 50rpx 0;
  }
}
</style>
