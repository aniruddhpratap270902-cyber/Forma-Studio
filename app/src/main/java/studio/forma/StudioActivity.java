package studio.forma;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.view.View;
import java.io.*;
import java.util.Locale;

public final class StudioActivity extends Activity {
    private WebView studio;
    private static final String HOST = "studio.forma.invalid";

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        studio = new WebView(this);
        android.widget.FrameLayout root = new android.widget.FrameLayout(this);
        root.setBackgroundColor(0xfff4f1e9);
        root.addView(studio);
        root.setOnApplyWindowInsetsListener((view, insets) -> {
            view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        getWindow().setStatusBarColor(0xfff4f1e9);
        studio.getSettings().setJavaScriptEnabled(true);
        studio.getSettings().setDomStorageEnabled(true);
        studio.getSettings().setAllowFileAccess(false);
        studio.getSettings().setAllowContentAccess(false);
        studio.setBackgroundColor(0xfff4f1e9);
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        studio.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                android.net.Uri url = req.getUrl();
                return !(req.isForMainFrame() && "GET".equals(req.getMethod()) &&
                    "https".equals(url.getScheme()) && HOST.equals(url.getEncodedAuthority()) &&
                    "/index.html".equals(url.getEncodedPath()));
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String path = req.getUrl().getPath();
                if (HOST.equals(req.getUrl().getHost()) && path != null && !path.contains("..")) {
                    try {
                        String ext = path.substring(path.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
                        String mime = ext.equals("js") ? "application/javascript" : MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                        return new WebResourceResponse(mime == null ? "application/octet-stream" : mime, null, getAssets().open(path.substring(1)));
                    } catch (IOException ignored) {}
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Missing", null, new ByteArrayInputStream(new byte[0]));
            }
        });
        setContentView(root);
        studio.loadUrl("https://" + HOST + "/index.html");
    }
    @Override protected void onPause() { studio.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); studio.onResume(); }
    @Override protected void onDestroy() { studio.destroy(); super.onDestroy(); }
}
