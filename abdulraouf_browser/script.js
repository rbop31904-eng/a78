// حفظ البيانات عند إرسال النموذج
document.getElementById('submitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        email: document.getElementById('email').value,
        reason: document.getElementById('reason').value,
        status: 'قيد المراجعة'
    };
    let list = JSON.parse(localStorage.getItem('apps') || '[]');
    list.push(data);
    localStorage.setItem('apps', JSON.stringify(list));
    alert('تم إرسال طلبك بنجاح!');
    location.reload();
});

// دخول لوحة الإدارة
function login() {
    const passwordInput = document.getElementById('pass').value;
    if(passwordInput === "123456") { // تقدر تغير كلمة السر من هنا
        document.getElementById('adminPanel').style.display = "block";
        render();
    } else { 
        alert("كلمة سر خاطئة!"); 
    }
}

// عرض الطلبات في لوحة التحكم
function render() {
    let list = JSON.parse(localStorage.getItem('apps') || '[]');
    let container = document.getElementById('requests');
    
    if (list.length === 0) {
        container.innerHTML = "<p>لا توجد طلبات حتى الآن.</p>";
        return;
    }

    container.innerHTML = list.map((item, i) => `
        <div class="card">
            <p><strong>الاسم:</strong> ${item.name} (${item.age} سنة)</p>
            <p><strong>البريد:</strong> ${item.email}</p>
            <p><strong>السبب:</strong> ${item.reason}</p>
            <p><strong>الحالة:</strong> ${item.status}</p>
            <button onclick="update(${i}, 'مقبول ✅')" style="background:green;">قبول</button>
            <button onclick="update(${i}, 'مرفوض ❌')" style="background:red;">رفض</button>
        </div>
    `).join('');
}

// تحديث حالة الطلب (قبول أو رفض)
function update(i, status) {
    let list = JSON.parse(localStorage.getItem('apps'));
    list[i].status = status;
    localStorage.setItem('apps', JSON.stringify(list));
    render();
}