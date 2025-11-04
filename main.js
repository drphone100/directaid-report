Edit main.js
// تحديث addRow للأعمدة الجديدة
function addRow(tbodyId) {
  const tbody = document.getElementById(tbodyId);
  const templateRow = tbody.querySelector('tr');
  const newRow = templateRow.cloneNode(true);
  newRow.querySelectorAll('input, select').forEach(el => {
    if (el.type === 'number') el.value = '';
    else if (el.tagName === 'SELECT') el.selectedIndex = 0;
    else el.value = '';
  });
  tbody.appendChild(newRow);
}

// تحديث save/load للأعمدة الجديدة
// (نفس الكود السابق مع تعديل عدد الأعمدة في الجداول)