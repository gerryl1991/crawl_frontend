<template>
  <el-form :inline="true" ref="formRef" :model="form" :rules="rules" label-position="top">

    <el-form-item label="Target Website">
      <el-input value="https://apps.cer-rec.gc.ca" disabled style="width: 200px" />
    </el-form-item>

    <el-form-item label="Date Range" prop="dateRange">
      <el-date-picker
        v-model="form.dateRange"
        type="daterange"
        range-separator="to"
        start-placeholder="Start date"
        end-placeholder="End date"
        format="YYYY-MM-DD"
        value-format="YYYY-MM-DD"
        :clearable="true"
        unlink-panels
      />
    </el-form-item>

    <el-form-item label="Application Type" prop="applicationType">
      <el-select
      v-model="form.applicationType"
      multiple
      collapse-tags
      collapse-tags-tooltip
      placeholder="Select"
      style="width: 300px"
    >
      <el-option
        v-for="item in applicationTypes"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
    </el-form-item>

    <div style="display: flex; justify-content: center; margin-top: 30px;">
      <el-button :loading="isLoading" @click="crawl" type="success">Search</el-button>
      <el-button
        type="primary"
        :disabled="tableData.length === 0"
        @click="upload"
      >
        Upload to Google Drive
      </el-button>
    </div>

  </el-form>


  <el-table v-loading="isLoading" :data="tableData" stripe style="width: 100%">
    <el-table-column prop="label" label="Name">
      <template #default="{ row }">
      <el-link :href="targetUrl + row.link" target="_blank">{{ row.label }}</el-link>
      </template>
    </el-table-column>
    <el-table-column prop="date" label="Date" width="200" />
    <el-table-column prop="submitter" label="Submitter" />
  </el-table>

</template>
<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { applicationTypes } from './options.ts'
import { crawlSite, uploadFiles } from './api/'

interface Form { 
  dateRange: string[] | null,
  applicationType: string[]
}

interface Result { 
  label: string,
  link: string,
  date: string,
  submitter: string
}

const isLoading = ref<boolean>(false)

const targetUrl = "https://apps.cer-rec.gc.ca"

const form = reactive({ 
  dateRange: ['2026-03-01', '2026-04-01'],
  applicationType: []
})

const tableData = ref<Result[]>([])

const formRef = ref<FormInstance>()

const rules: FormRules<Form> = {
  dateRange: [
    {
      required: true,
      message: 'Please select a date range',
      trigger: 'change',
    },
  ],
  applicationType: [
    {
      required: true,
      message: 'Please select at least one application type',
      trigger: 'change',
    },
  ],
}

const crawl = async () => {
  if (!formRef.value) return

  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  try {
    isLoading.value = true
    const data = await crawlSite(form)
    tableData.value = data.records
  } catch (error) {
    console.log(error)
  } finally {
    isLoading.value = false
  }
}

const upload = async () => {
  try {
    const result = await uploadFiles({
    records: tableData.value
    });

    console.log(result);
  } catch (err) {
    console.error(err);
  }
};

</script>
<style scoped>
.el-form {
  padding: 20px;
}
</style>