package com.qursan.dir3;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import java.util.Locale;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceResponse;
import java.io.InputStream;

/**
 * Loads the live site so lesson and app updates reach users without a new APK.
 * Offline, the site's service worker serves the last copy; if the site was never
 * loaded, the bundled copy in assets is shown. Progress lives in SharedPreferences
 * through the Dir3Native bridge so it is the same online, offline and in the bundled copy.
 */
public class MainActivity extends Activity {
    static final String LIVE = "https://mojtabaqasem0-dotcom.github.io/Cybersecurity/";
    static final String LOCAL = "file:///android_asset/index.html";
    private WebView web;
    private SharedPreferences prefs;
    private boolean fellBack = false;
    private TextToSpeech tts;
    private boolean ttsOk = false;
    private String mediaGen = "";

    /** الصور والصوت والخطوط تُقرأ من داخل التطبيق دائماً، فلا تحتاج إنترنت. */
    private WebResourceResponse fromAssets(String url) {
        if (!url.startsWith(LIVE)) return null;
        String rest = url.substring(LIVE.length());
        int q = rest.indexOf('?');
        String path = q >= 0 ? rest.substring(0, q) : rest;
        String query = q >= 0 ? rest.substring(q + 1) : "";
        String mime;
        if (path.startsWith("tts/") && path.endsWith(".mp3")) {
            // صوت أُعيد تسجيله بعد هذا الإصدار من التطبيق: يُؤخذ من الموقع
            if (query.contains("g=") && !query.contains("g=" + mediaGen)) return null;
            mime = "audio/mpeg";
        } else if (path.startsWith("img/")) mime = path.endsWith(".png") ? "image/png" : path.endsWith(".jpg") ? "image/jpeg" : "image/webp";
        else if (path.startsWith("fonts/")) mime = path.endsWith(".css") ? "text/css" : "font/woff2";
        else return null;
        try {
            InputStream in = getAssets().open(path);
            return new WebResourceResponse(mime, null, in);
        } catch (Exception e) { return null; }
    }

    public class Bridge {
        @JavascriptInterface public String get() { return prefs.getString("progress", ""); }
        @JavascriptInterface public void set(String v) { prefs.edit().putString("progress", v == null ? "" : v).apply(); }
        @JavascriptInterface public boolean canSpeak() { return ttsOk; }
        @JavascriptInterface public void speak(String text, float rate) {
            if (tts == null || !ttsOk || text == null) return;
            tts.setLanguage(Locale.US);
            tts.setSpeechRate(rate <= 0 ? 0.9f : rate);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null);
        }
        @JavascriptInterface public boolean canSpeakAr() {
            if (tts == null || !ttsOk) return false;
            int r = tts.isLanguageAvailable(new Locale("ar"));
            return r >= TextToSpeech.LANG_AVAILABLE;
        }
        @JavascriptInterface public void speakAr(String text, float rate, String id) {
            if (tts == null || !ttsOk || text == null) return;
            tts.setLanguage(new Locale("ar"));
            tts.setSpeechRate(rate <= 0 ? 1f : rate);
            java.util.HashMap<String, String> m = new java.util.HashMap<String, String>();
            m.put(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, id == null ? "x" : id);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, m);
        }
        @JavascriptInterface public String appVersion() { return "4.4.1"; }
        /** رقم جيل الصوت المضمّن داخل التطبيق ("" إن لم يوجد). الصفحة تعرف به أن الصور والصوت لا تحتاج إنترنت. */
        @JavascriptInterface public String mediaGen() { return mediaGen; }
        @JavascriptInterface public void stopSpeak() { if (tts != null) tts.stop(); }
        @JavascriptInterface public void goLive() {
            prefs.edit().putBoolean("migrated", true).apply();
            web.post(new Runnable() { public void run() { web.loadUrl(LIVE); } });
        }
    }

    private boolean ours(String url) {
        return url.startsWith("file:") || url.startsWith(LIVE) && !url.endsWith(".apk");
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        prefs = getSharedPreferences("dir3", MODE_PRIVATE);
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            public void onInit(int st) {
                if (st == TextToSpeech.SUCCESS) {
                    int r = tts.setLanguage(Locale.US);
                    ttsOk = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
                    tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
                        public void onStart(String id) {}
                        public void onError(String id) { done(id); }
                        public void onDone(String id) { done(id); }
                        void done(final String id) {
                            web.post(new Runnable() { public void run() {
                                web.loadUrl("javascript:window.__ttsDone&&window.__ttsDone('" + id.replaceAll("[^A-Za-z0-9_-]", "") + "')");
                            } });
                        }
                    });
                }
            }
        });
        try {
            InputStream g = getAssets().open("tts/GEN");
            byte[] b = new byte[16]; int n = g.read(b); g.close();
            if (n > 0) mediaGen = new String(b, 0, n, "UTF-8").trim();
        } catch (Exception e) { mediaGen = ""; }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(0xee, 0xf5, 0xf3));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        web.addJavascriptInterface(new Bridge(), "Dir3Native");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (ours(url)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
                return true;
            }
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, String url) {
                WebResourceResponse r = fromAssets(url);
                return r != null ? r : super.shouldInterceptRequest(v, url);
            }
            @Override
            public void onReceivedError(WebView v, int code, String desc, String failingUrl) {
                // Called for main-frame failures only (e.g. offline before the site was ever cached).
                if (!fellBack) { fellBack = true; v.loadUrl(LOCAL); }
            }
        });
        setContentView(web);
        if (state != null) web.restoreState(state);
        else if (!prefs.getBoolean("migrated", false)) web.loadUrl(LOCAL + "#migrate");
        else web.loadUrl(LIVE);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        // عند الخروج من التطبيق دون إغلاقه: أوقف الشرح والصوت
        if (tts != null) tts.stop();
        if (web != null) { web.loadUrl("javascript:window.__appPause&&window.__appPause()"); web.onPause(); }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }
}
