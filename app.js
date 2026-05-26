const results = [
  {
    name: 'Comminuted Fracture',
    percent: 82.5,
    pathology: '疑似高能量创伤导致的粉碎性骨折'
  },
  {
    name: 'Spiral Fracture',
    percent: 7.0,
    pathology: '可能存在旋转性暴力损伤'
  },
  {
    name: 'Fracture Dislocation',
    percent: 6.4,
    pathology: '需评估关节稳定性'
  }
];

const container = document.getElementById('results');

function renderResults() {
  container.innerHTML = '';

  results.forEach((item, index) => {
    container.innerHTML += `
      <div class="result-card">
        <h3>${index + 1}. ${item.name}</h3>
        <p>概率：${item.percent}%</p>

        <div class="progress">
          <div class="progress-bar" style="width:${item.percent}%"></div>
        </div>

        <p>
          <strong>病理分析：</strong>
          ${item.pathology}
        </p>
      </div>
    `;
  });
}

renderResults();

function classifyImage() {
  alert('AI 正在分析 X-ray 图像...');
}

const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');

imageInput.addEventListener('change', function(e) {
  const file = e.target.files[0];

  if(file) {
    preview.src = URL.createObjectURL(file);
  }
});
