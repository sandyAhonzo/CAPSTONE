import { db } from './firebase-config.js';
import { collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore-lite.js';

const ethnicitySelect = document.getElementById('ethnicity-select');
const subgroupSelect = document.getElementById('subgroup-select');
const itemsList = document.getElementById('items-list');

// Load subgroups when ethnicity is selected
ethnicitySelect.addEventListener('change', async () => {
  const ethnicity = ethnicitySelect.value;
  subgroupSelect.innerHTML = '<option value="">Select Subgroup</option>';
  itemsList.innerHTML = '';

  if (!ethnicity) return;

  const q = query(collection(db, 'subgroups'), where('ethnicity', '==', ethnicity));
  const querySnapshot = await getDocs(q);

  querySnapshot.forEach(doc => {
    const data = doc.data();
    const option = document.createElement('option');
    option.value = doc.id;
    option.textContent = data.name;
    subgroupSelect.appendChild(option);
  });
});

// Load items when subgroup is selected
subgroupSelect.addEventListener('change', async () => {
  const subgroupId = subgroupSelect.value;
  itemsList.innerHTML = '';

  if (!subgroupId) return;

  const q = query(collection(db, 'dowryItems'), where('subgroupId', '==', subgroupId));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    itemsList.innerHTML = '<li>No items found for this subgroup.</li>';
  } else {
    querySnapshot.forEach(doc => {
      const item = doc.data();
      const li = document.createElement('li');
      li.textContent = item.name;
      itemsList.appendChild(li);
    });
  }
});
