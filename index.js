document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // ตรวจสอบข้อมูล (ตัวอย่าง - ในการใช้งานจริงควรตรวจสอบกับเซิร์ฟเวอร์)
    if (username && password) {
        // แสดงข้อความกำลังโหลด
        alert('เข้าสู่ระบบสำเร็จ! กำลังนำคุณไปยังเว็บไซต์...');
        
        // เด้งไปเว็บ Y8
        window.location.href = 'https://www.y8.com';
    } else {
        alert('กรุณากรอกข้อมูลให้ครบถ้วน');
    }
});

// ฟังก์ชันสำหรับปุ่มสมัครสมาชิก
document.addEventListener('DOMContentLoaded', function() {
    const signupLink = document.querySelector('.signup-link a');
    
    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        
        // เปลี่ยนเป็น URL หน้าสมัครสมาชิกของคุณ
        alert('กำลังไปหน้าสมัครสมาชิก...');
        window.location.href = 'register.html'; // เปลี่ยนเป็น URL ที่ต้องการ
        
        // หรือถ้าต้องการไปเว็บอื่น เช่น
        // window.location.href = 'https://www.y8.com/register';
    });
    
    // ฟังก์ชันสำหรับลืมรหัสผ่าน
    const forgotLink = document.querySelector('.forgot-password');
    
    forgotLink.addEventListener('click', function(e) {
        e.preventDefault();
        
        alert('กำลังไปหน้าลืมรหัสผ่าน...');
        window.location.href = 'forgot-password.html'; // เปลี่ยนเป็น URL ที่ต้องการ
        
        // หรือถ้าต้องการไปเว็บอื่น เช่น
        // window.location.href = 'https://www.y8.com/forgot-password';
    });
});