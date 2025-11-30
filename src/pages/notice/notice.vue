<template>
  <view class="noticePage">
    <view class="item-card" v-for="item in notice.list" :key="item.pkId">
      <view class="time">{{ item.createTime }}</view>
      <view class="content-card">
        <view class="top">
          <view class="tips">{{ item.title }}</view>
          <rich-text class="content" :nodes="item.content"></rich-text>
        </view>
        <view class="bottom">
          <navigator :url="'/pages/notice/detail?id=' + item.pkId" class="more">
            查看详情 >
          </navigator>
        </view>
      </view>
    </view>
    <view class="loading-text">
      {{ finish ? '没有更多数据~' : '正在加载...' }}
    </view>
  </view>
</template>
<script setup>
import { onMounted, ref, reactive } from 'vue'
import { getNoticePage } from '@/service/notice'
import { onReachBottom } from '@dcloudio/uni-app'
// 分⻚参数封装：当前⻚和每⻚条数
const pageParams = reactive({
  page: 1,
  limit: 10,
})
// 封装公告数据：数组和总条数
const notice = reactive({
  list: [],
  total: 0,
})
const finish = ref(false)
// 封装获取公告列表的函数
const getAllNotice = async () => {
  // 退出加载，弹出 toast
  if (finish.value === true) {
    return uni.showToast({ icon: 'none', title: '没有更多数据~' })
  }
  // 使⽤分⻚参数调⽤接⼝
  const res = await getNoticePage(pageParams)
  // 将请求到的数据追加到数组尾部
  notice.list.push(...res.data.list)
  // 总条数更新
  notice.total = res.data.total
  // 如果还没到最后⼀⻚
  if (notice.list.length < notice.total) {
    // ⻚码累加
    pageParams.page++
  } else {
    // 结束加载
    finish.value = true
  }
}

// 组件挂载的时候加载数据
onMounted(() => getAllNotice())
// ⻚⾯触底加载数据
onReachBottom(() => getAllNotice())
</script>
<style lang="scss" scoped>
page {
  background: #f5f5f5;
}
.noticePage {
  padding: 20rpx;
  .item-card {
    margin-bottom: 40rpx;
    .time {
      width: 300rpx;
      padding: 6rpx 0;
      margin: 0 auto;
      text-align: center;
      background: rgba(36, 51, 41, 0.2);
      border-radius: 28rpx;
      margin-bottom: 20rpx;
      color: #fff;
      font-size: 28rpx;
    }
    .content-card {
      background: #fff;
      padding: 20rpx;
      border-radius: 18rpx;
      .top {
        padding-bottom: 20rpx;
        .tips {
          color: #000;
          font-size: 30rpx;
        }
        .content {
          margin-top: 20rpx;
          font-size: 24rpx;
          max-height: 180rpx;
          line-height: 40rpx;
          color: #666;
          // 三⾏超出隐藏显示省略号
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }
      }
      .bottom {
        border-top: 1px solid #eee;
        padding-top: 10rpx;
        text-align: right;
        color: #ccc;
        font-size: 24rpx;
      }
    }
  }
  .loading-text {
    text-align: center;
    font-size: 28rpx;
    color: #666;
    padding: 20rpx 0;
  }
}
</style>
