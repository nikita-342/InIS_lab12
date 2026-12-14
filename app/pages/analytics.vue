<script setup lang="ts">
interface PricePoint {
  category: string
  averagePrice: number
  count: number
}

const config = useRuntimeConfig()
const chart = ref<HTMLDivElement | null>(null)
const loadError = ref('')

useSeoMeta({
  title: 'Аналитика — solara',
  description: 'Средняя цена цифровых товаров по категориям'
})

onMounted(async () => {
  try {
    const summary = await $fetch<PricePoint[]>(config.public.analyticsApi)
    if (!summary.length || !chart.value) {
      loadError.value = 'Нет данных для графика'
      return
    }

    const Plotly = (await import('plotly.js-dist-min')).default
    await Plotly.newPlot(
      chart.value,
      [
        {
          type: 'scatter',
          mode: 'lines+markers',
          x: summary.map((item) => item.category),
          y: summary.map((item) => item.averagePrice),
          customdata: summary.map((item) => item.count),
          line: { color: '#635bff', width: 3 },
          marker: { color: '#635bff', size: 10 },
          hovertemplate: '%{x}<br>Средняя цена: $%{y}<br>Товаров: %{customdata}<extra></extra>'
        }
      ],
      {
        title: { text: 'Средняя цена товаров по категориям' },
        xaxis: { title: { text: 'Категория' } },
        yaxis: { title: { text: 'Средняя цена, $' }, rangemode: 'tozero' },
        margin: { t: 64, r: 24, b: 64, l: 64 },
        paper_bgcolor: '#ffffff',
        plot_bgcolor: '#ffffff'
      },
      { responsive: true, displayModeBar: false }
    )
  } catch {
    loadError.value = 'Не удалось загрузить аналитику'
  }
})
</script>

<template>
  <section class="analytics">
    <h1>Аналитика</h1>
    <p class="lead">
      Линейный график показывает, как меняется средняя цена от категории к категории.
      Точки считаются на сервере по товарам в базе.
    </p>
    <p v-if="loadError" class="error">{{ loadError }}</p>
    <div v-else ref="chart" class="chart"></div>
  </section>
</template>

<style scoped>
.analytics {
  padding: 8px 0 24px;
}

h1 {
  margin: 0 0 8px;
  font-size: 40px;
  letter-spacing: -0.03em;
}

.lead {
  max-width: 640px;
  margin: 0 0 24px;
  color: #3e4452;
}

.chart {
  min-height: 480px;
  padding: 12px;
  border-radius: 16px;
  background: #ffffff;
}

.error {
  color: #d14343;
}
</style>
