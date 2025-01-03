const audioPlayer = document.getElementById('musicplayer');
const playPauseBtn = document.getElementById('playPauseBtn');

// 切换音乐播放和暂停
function toggleMusic() {
    if (audioPlayer.paused || audioPlayer.currentTime === 0) {
        audioPlayer.play().then(() => {
            playPauseBtn.innerHTML = '&#10006;'; // 显示叉号图标表示停止
        }).catch(error => {
            console.error('无法播放音频:', error); // 播放失败时捕获错误
        });
    } else {
        audioPlayer.pause(); // 暂停音频
        audioPlayer.currentTime = 0; // 重置音频为开始位置
        playPauseBtn.innerHTML = '&#9835;'; // 显示音符图标表示播放
    }
}

// 页面加载时确保音频可以播放
window.onload = () => {
    console.log('页面加载完成');
};
