// Pennywise standalone: the small stand-in for the File viewer the app normally runs inside.
// It gives the app a route to start on, keeps the address bar in step with the tabs, and
// answers the viewer's local-storage calls with this browser's own localStorage.
(function () {
    function store() {
        try {
            var s = window.localStorage;
            var probe = '__pw_probe__';
            s.setItem(probe, '1');
            var ok = s.getItem(probe) === '1';
            s.removeItem(probe);
            return ok ? s : null;
        } catch (e) {
            return null;
        }
    }
    function routeFromHash() {
        var h = window.location.hash || '';
        return h.length > 1 ? h.slice(1) : '/';
    }
    window.instinctFile = {
        isOwnerUser: true,
        initialRoute: routeFromHash(),
        route: function (path) {
            try {
                window.history.replaceState(null, '', '#' + path);
            } catch (e) {
                window.location.hash = path;
            }
        },
        request: function (method, params) {
            var s = store();
            if (!s) return Promise.resolve({ status: 'error' });
            var key = params && params.key;
            if (method === 'local.read') {
                var value = s.getItem(key);
                return Promise.resolve({ status: 'saved', value: value === null ? undefined : value });
            }
            if (method === 'local.write') {
                try {
                    s.setItem(key, String(params.value));
                    return Promise.resolve({ status: 'saved' });
                } catch (e) {
                    return Promise.resolve({ status: 'error' });
                }
            }
            return Promise.resolve({ status: 'unknown' });
        },
        subscribe: function () { return function () {}; },
        start: function () {},
        getOpen: function () { return null; }
    };
})();
