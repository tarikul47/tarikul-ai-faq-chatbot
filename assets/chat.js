(function () {
	'use strict';
	if (typeof AFCD === 'undefined') { return; }

	// Wire up one chat box (works for the floating window and for the shortcode).
	function init(root) {
		var log = root.querySelector('.afcd__log');
		var form = root.querySelector('.afcd__form');
		var input = root.querySelector('.afcd__input');
		var send = root.querySelector('.afcd__send');

		// textContent only: replies are never inserted as HTML.
		function add(text, who) {
			var p = document.createElement('p');
			p.className = 'afcd__msg afcd__msg--' + who;
			p.textContent = text;
			log.appendChild(p);
			log.scrollTop = log.scrollHeight;
			return p;
		}

		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var text = input.value.trim();
			if (!text) { return; }
			add(text, 'user');
			input.value = '';
			send.disabled = true;
			var wait = add('…', 'bot');

			fetch(AFCD.url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': AFCD.nonce },
				body: JSON.stringify({ message: text.slice(0, AFCD.maxInput) })
			})
				.then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j || {} }; }); })
				.then(function (res) {
					wait.textContent = res.ok && res.body.answer ? res.body.answer : (res.body.message || 'Something went wrong.');
				})
				.catch(function () { wait.textContent = 'Network error. Please try again.'; })
				.then(function () { send.disabled = false; input.focus(); });
		});

		return {
			add: add,
			focus: function () { input.focus(); }
		};
	}

	var floatEl = document.querySelector('[data-afcd-float]');
	var floatBox = floatEl ? floatEl.querySelector('[data-afcd]') : null;
	var floatApi = null;

	Array.prototype.forEach.call(document.querySelectorAll('[data-afcd]'), function (root) {
		var api = init(root);
		if (root === floatBox) { floatApi = api; }
	});

	// Floating bubble: click to open, click again (or the x, or Esc) to close.
	if (floatEl && floatApi) {
		var launcher = floatEl.querySelector('.afcd-launcher');
		var panel = floatEl.querySelector('.afcd-panel');
		var closeBtn = floatEl.querySelector('.afcd-panel__close');
		var welcomed = false;

		var setOpen = function (open) {
			panel.hidden = !open;
			floatEl.classList.toggle('is-open', open);
			launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
			launcher.setAttribute('aria-label', open ? 'Close chat' : 'Open chat');
			if (open) {
				if (!welcomed && AFCD.welcome) {
					floatApi.add(AFCD.welcome, 'bot');
					welcomed = true;
				}
				floatApi.focus();
			}
		};

		launcher.addEventListener('click', function () { setOpen(panel.hidden); });
		closeBtn.addEventListener('click', function () { setOpen(false); launcher.focus(); });
		floatEl.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && !panel.hidden) { setOpen(false); launcher.focus(); }
		});
	}
}());
