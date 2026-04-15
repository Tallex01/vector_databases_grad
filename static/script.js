const inputOne = document.getElementById('text-one');
const inputTwo = document.getElementById('text-two');
const button = document.getElementById('compare-btn');
const result = document.getElementById('result');
const statusText = document.getElementById('status');
const scoreBadge = document.getElementById('score-badge');

async function compareSimilarity() {
  const text1 = inputOne.value.trim();
  const text2 = inputTwo.value.trim();

  if (!text1 || !text2) {
    statusText.textContent = 'Please enter both pieces of text first.';
    result.textContent = 'Your similarity score will appear here.';
    scoreBadge.textContent = '';
    return;
  }

  button.disabled = true;
  statusText.textContent = 'Calculating similarity...';
  result.textContent = 'Loading...';
  scoreBadge.textContent = '';

  try {
    const response = await fetch(
      `/similarity?text1=${encodeURIComponent(text1)}&text2=${encodeURIComponent(text2)}`
    );

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const similarity = typeof data === 'number' ? data : data.similarity;

    if (typeof similarity !== 'number' || Number.isNaN(similarity)) {
      throw new Error('Unexpected response format from the server.');
    }

    statusText.textContent = 'Similarity calculated successfully.';
    scoreBadge.textContent = `${(similarity * 100).toFixed(1)}% match`;
    result.textContent = similarity.toFixed(6);
  } catch (error) {
    statusText.textContent = 'Could not calculate similarity.';
    result.textContent = error.message;
    scoreBadge.textContent = '';
  } finally {
    button.disabled = false;
  }
}

button.addEventListener('click', compareSimilarity);

[inputOne, inputTwo].forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      compareSimilarity();
    }
  });
});
