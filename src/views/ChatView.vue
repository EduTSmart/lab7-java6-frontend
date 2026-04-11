<template>
    <div class="chat-container">
        <div class="header">
            <input v-model="username" :disabled="connected" placeholder="Nhập tên..." />
            <button @click="connect" :disabled="connected">Connect</button>
            <button @click="disconnect" :disabled="!connected">Disconnect</button>
        </div>

        <div class="output">
            <h3>OUTPUT</h3>
            <ul>
                <li v-for="(msg, index) in chatMessages" :key="index">
                    <strong>{{ msg.sender }}:</strong> {{ msg.content }}
                </li>
            </ul>
        </div>

        <div class="input-area">
            <h3>INPUT</h3>
            <label>Message: </label>
            <input v-model="message" @keyup.enter="sendMessage" :disabled="!connected" />
            <button @click="sendMessage" :disabled="!connected">Send</button>
        </div>
    </div>
</template>

<script>
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';


export default {
    data() {
        return {
            username: '',
            message: '',
            chatMessages: [],
            stompClient: null,
            connected: false
        }
    },
    methods: {
        connect() {
            if (!this.username) return alert("Vui lòng nhập tên!");
            const socket = new SockJS('http://localhost:8181/ws');
            this.stompClient = Stomp.over(socket);
            this.stompClient.connect({}, () => {
                this.connected = true;
                this.stompClient.subscribe('/topic/public', (payload) => {
                    this.chatMessages.push(JSON.parse(payload.body));
                });
            });
        },
        sendMessage() {
            if (this.message && this.stompClient) {
                const msg = { sender: this.username, content: this.message, type: 'CHAT' };
                this.stompClient.send("/app/chat.sendMessage", {}, JSON.stringify(msg));
                this.message = '';
            }
        },
        disconnect() {
            if (this.stompClient) this.stompClient.disconnect();
            this.connected = false;
        }
    }
}
</script>

<style scoped>
/* Bạn thêm CSS để giống hình mẫu nhé */
.chat-container {
    border: 5px solid #5bc0de;
    padding: 20px;
    width: 500px;
    margin: auto;
}
</style>