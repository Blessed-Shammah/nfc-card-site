const options = document.querySelector('.demo-options');
const sampleLabel = document.querySelector('#sample-label');
const sampleValue = document.querySelector('#sample-value code');
const sampleDescription = document.querySelector('#sample-description');

const assetLink = {
  label: sampleLabel.textContent,
  value: sampleValue.textContent,
  description: sampleDescription.textContent,
};

const scanExport = {
  label: 'Example history export excerpt',
  value: JSON.stringify({
    version: 1,
    scans: [{ uid: '04:7A:3C:91:22:4D:80', scannedAtEpochMs: 1764593100000 }],
  }, null, 2),
  description: 'Import the JSON file into your system. Match the UID to an item record and use the timestamp to log the scan.',
};

options.addEventListener('change', (event) => {
  const example = event.target.value === 'json' ? scanExport : assetLink;
  sampleLabel.textContent = example.label;
  sampleValue.textContent = example.value;
  sampleDescription.textContent = example.description;
});

options.hidden = false;
