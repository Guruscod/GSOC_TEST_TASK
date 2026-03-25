document.addEventListener('DOMContentLoaded', function () {
    const titleInput = document.getElementById('jform_title');

    // Only fill title if it's empty (new article)
    if (!titleInput || titleInput.value.trim() !== '') {
        return;
    }

    // Call com_ajax to get default title
    Joomla.request({
        url: 'index.php?option=com_ajax&plugin=autotitle&group=content&format=json',
        method: 'GET',
        onSuccess: function (response) {
            try {
                const result = JSON.parse(response);
                if (result.success && result.default_title) {
                    titleInput.value = result.default_title;
                }
            } catch (err) {
                console.log('AutoTitle plugin error');
            }
        }
    });
});