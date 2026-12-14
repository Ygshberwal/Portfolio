const resumeUrl = '/resume.pdf';
const downloadName = 'Yogesh_Berwal_Resume.pdf';

function showResumeError() {
  window.alert('Sorry, the résumé is temporarily unavailable. Please try again later or contact me by email.');
}

document.querySelectorAll<HTMLAnchorElement>('[data-resume-download]').forEach(link => {
  link.addEventListener('click', async event => {
    event.preventDefault();

    try {
      const response = await fetch(resumeUrl);
      if (!response.ok || !/application\/pdf/i.test(response.headers.get('content-type') ?? '')) {
        showResumeError();
        return;
      }

      const pdf = await response.blob();
      if (pdf.size < 5 || new TextDecoder().decode(await pdf.slice(0, 5).arrayBuffer()) !== '%PDF-') {
        showResumeError();
        return;
      }

      const objectUrl = URL.createObjectURL(pdf);
      const download = document.createElement('a');
      download.href = objectUrl;
      download.download = downloadName;
      download.hidden = true;
      document.body.append(download);
      download.click();
      download.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      showResumeError();
    }
  });
});
