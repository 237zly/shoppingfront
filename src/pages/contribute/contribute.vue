<template>
  <view class="contribute">
    <uni-forms :rules="rules" :model="contributeForm" ref="formRef">
      <!-- 表单内容 -->
      <view class="form-item">
        <text class="label">昵称</text>
        <text class="account">{{ userStore.userInfo.nickname }}</text>
      </view>
      <uni-forms-item name="title" class="form-item">
        <text class="label">标题</text>
        <input class="input" v-model="contributeForm.title" type="text" placeholder="请填写标题" />
      </uni-forms-item>
      <uni-forms-item name="isTop" class="form-item">
        <text class="label" @change="isTopChange">是否置顶</text>
        <radio-group>
          <label class="radio">
            <radio value="1" color="#1296db" :checked="contributeForm.isTop == 1" />
            是
          </label>
          <label class="radio">
            <radio value="0" color="#1296db" :checked="contributeForm.isTop == 0" />
            否
          </label>
        </radio-group>
      </uni-forms-item>
      <uni-forms-item name="downloadUrl" class="form-item">
        <text class="label">下载链接</text>
        <input
          @change="handleUrlChange"
          class="input"
          v-model="contributeForm.downloadUrl"
          type="text"
          placeholder="请填写下载链接"
        />
      </uni-forms-item>
      <uni-forms-item name="diskType" class="form-item">
        <text class="label">⽹盘类型</text>
        <view class="placeholder">请输⼊⽹盘地址</view>
      </uni-forms-item>
      <uni-forms-item name="price" class="form-item">
        <text class="label">积分</text>
        <input
          class="input"
          type="number"
          placeholder="请输⼊兑换需要的积分"
          v-model="contributeForm.price"
        />
      </uni-forms-item>
      <uni-forms-item name="detail">
        <text class="label">资源描述</text>
        <textarea
          class="textarea"
          :maxlength="100"
          placeholder="请填写资源描述"
          v-model="contributeForm.detail"
        />
      </uni-forms-item>
    </uni-forms>
    <view class="tags">
      <uni-collapse-item title="标签" :show-animation="true">
        <view class="tagContent">
          <uni-tag
            @tap="setTagsInverted(item)"
            class="tag"
            :inverted="!item.inverted"
            :text="item.title"
            type="primary"
            v-for="item in contributeTypeList.tagList"
            :key="item.pkId"
          />
        </view>
      </uni-collapse-item>
    </view>
    <view></view>
    <view></view>
    <view class="tags">
      <uni-collapse-item title="资源类型" :show-animation="true">
        <view class="tagContent">
          <template v-if="contributeTypeList.resourceList.length">
            <uni-tag
              @tap="setResourceInverted(item)"
              class="tag"
              :inverted="!item.inverted"
              :text="item.title"
              type="primary"
              v-for="item in contributeTypeList.resourceList"
              :key="item.pkId"
            />
          </template>
        </view>
      </uni-collapse-item>
    </view>
    <view></view>
  </view>
  <!-- 提交按钮 -->
  <button class="button" @tap="handleSubmitClick">投 稿</button>
</template>
<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
import { logout } from '@/service/user'
const contributeTypeList = ref({
  panList: [],
  resourceList: [
    {
      pkId: 1,
      title: '分类',
    },
  ],
  tagList: [
    {
      pkId: 1,
      title: '测试',
      isHot: 0,
    },
  ],
})
/**
 * 投稿表单
 */
const contributeForm = ref({
  title: '',
  isTop: 1,
  downloadUrl: '',
  price: 0,
  detail: '',
  tags: [],
  diskType: null,
  resType: [],
})
// 定义校验规则
const rules = {
  title: {
    rules: [{ required: true, errorMessage: '请输⼊投稿标题' }],
  },
  isTop: {
    rules: [{ required: true, errorMessage: '请选择是否置顶' }],
  },
  diskType: {
    rules: [{ required: true, errorMessage: '请选择分类类型' }],
  },
  downloadUrl: {
    rules: [{ required: true, errorMessage: '请输⼊下载链接' }],
  },
  price: {
    rules: [
      { required: true, errorMessage: '请输⼊积分' },
      {
        pattern: /^[1-9]\d*$/,
        errorMessage: '请输⼊⼤于0的整数',
      },
    ],
  },
  detail: {
    rules: [
      { required: true, errorMessage: '请输⼊投稿详情' },
      {
        min: 10,
        max: 100,
        errorMessage: '请输⼊10-100个字符',
      },
    ],
  },
}
// 表单实例
const formRef = ref()
// 是否置顶change事件
const isTopChange = (e) => {}
// 监听输⼊框url的变化
const handleUrlChange = (e) => {}
// 更新点击tag
const setTagsInverted = (item) => {}

// 使⽤资源类型标签
const setResourceInverted = (item) => {}
// 投稿
const handleSubmitClick = () => {}
</script>

<style lang="scss" scoped>
page {
  background-color: #f4f4f4;
}
.contribute {
  margin: 20rpx 20rpx 0;
  padding: 0 20rpx;
  border-radius: 10rpx;
  background-color: #fff;
  .form-item,
  .uni-forms-item {
    display: flex;
    align-items: center;
    min-height: 80rpx;
    padding: 20rpx 10rpx;
    background-color: #fff;
    font-size: 28rpx;
    border-bottom: 1rpx solid #ddd;
    position: relative;
    margin-bottom: 0;
    // 调整 uni-forms 样式
    .uni-forms-item__content {
      display: flex;
    }
    .uni-forms-item__error {
      margin-left: 200rpx;
    }
    &:last-child {
      border: none;
    }
    .label {
      width: 200rpx;
      color: #333;
    }
    .textarea {
      width: 80%;
      max-height: 200rpx;
    }
    .radio {
      margin: 0 20rpx;
    }
    .input {
      flex: 1;
      display: block;
      height: 46rpx;
    }
    .placeholder {
      color: #808080;
    }
  }
}
.button {
  height: 80rpx;
  margin: 30rpx 20rpx;
  color: #fff;
  border-radius: 80rpx;
  font-size: 30rpx;
  background-color: #1296db;
}
.tags {
  margin-top: 8rpx;
  border-bottom: 1rpx solid #ddd;
  &:last-child {
    border: none;
  }
  .tagContent {
    padding: 10rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    .tag {
      margin-right: 20rpx;
      margin-bottom: 30rpx;
    }
    .no-data {
      text-align: center;
    }
  }
}
</style>
