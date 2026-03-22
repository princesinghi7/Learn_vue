<template>
  <div class="sidebar">
    <div class="user">
      <img src="https://i.pravatar.cc/40" />
      <div>
        <h3>John Doe</h3>
        <span class="status">● Online</span>
      </div>
    </div>

    <div class="channels">
      <ChannelItem name="General" last="Hey there!" time="10:01" active />
      <ChannelItem name="Random" last="What's up?" time="09:45" />
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 280px;
  background: #020617;
  color: white;
  padding: 20px;
}

.user {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.status {
  font-size: 12px;
  color: #22c55e;
}

.channels {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>