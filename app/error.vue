<script setup lang="ts">
// Clean error page for company website
</script>

<template>
  <div class="w-full flex flex-col items-center justify-center min-h-screen py-12">
    <div class="text-center space-y-6 max-w-3xl px-4">
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Oops!</h1>
      <p class="text-lg text-muted-foreground sm:text-xl">
        Something went wrong. Please try again later.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Button @click="$router.go(-1)">Go Back</Button>
        <Button variant="outline" @click="$router.push('/')">Home</Button>
      </div>
    </div>
  </div>
</template>
