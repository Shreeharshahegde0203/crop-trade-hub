import os, subprocess as sp, zipfile, shutil, hashlib, tempfile, secrets
from pathlib import Path
root=Path.cwd()
assert hashlib.sha256(Path('Tula-0.1.apk').read_bytes()).hexdigest()=='f45bcf8167c4235076a3a706e59ed21b5693bdabdb7417e592f6341a9c6727c4'
sdk=Path(os.environ['ANDROID_HOME'])
bt=max(p for p in (sdk/'build-tools').glob('*') if p.name.replace('.','').isdigit())
jar=max(p for p in (sdk/'platforms').glob('android-*/android.jar') if p.parent.name[8:].isdigit())
def run(*args): sp.run(list(map(str,args)),check=True)
with tempfile.TemporaryDirectory() as td:
 os.chdir(td)
 for p in ('assets','res/drawable-nodpi','classes'): Path(p).mkdir(parents=True)
 shutil.copy(root/'tula/index.html','assets/index.html')
 Path('res/drawable-nodpi/tula.png').write_bytes(zipfile.ZipFile(root/'Tula-0.1.apk').read('res/drawable/tula.png'))
 Path('AndroidManifest.xml').write_text("""<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="in.tula.money" android:versionCode="4" android:versionName="0.4">
 <uses-sdk android:minSdkVersion="26" android:targetSdkVersion="35"/>
 <application android:allowBackup="false" android:label="Tula" android:enableOnBackInvokedCallback="true" android:icon="@drawable/tula" android:theme="@android:style/Theme.Material.NoActionBar" android:usesCleartextTraffic="false">
 <receiver android:name=".ExpenseWidget" android:label="Add expense" android:icon="@drawable/expense_mark" android:exported="false">
  <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter>
  <meta-data android:name="android.appwidget.provider" android:resource="@xml/expense_info"/>
 </receiver>
 <activity android:name=".Main" android:launchMode="singleTask" android:exported="true" android:windowSoftInputMode="adjustResize">
 <intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter>
 </activity></application></manifest>""")
 for p in ('res/xml','res/layout','res/drawable','generated'):Path(p).mkdir()
 Path('res/xml/expense_info.xml').write_text("""<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
 android:minWidth="40dp" android:minHeight="40dp" android:targetCellWidth="1" android:targetCellHeight="1"
 android:initialLayout="@layout/add_expense" android:previewLayout="@layout/add_expense"
 android:previewImage="@drawable/expense_mark" android:resizeMode="none" android:updatePeriodMillis="0" android:widgetCategory="home_screen"/>""")
 Path('res/layout/add_expense.xml').write_text("""<ImageView xmlns:android="http://schemas.android.com/apk/res/android" android:id="@+id/quick_add"
 android:layout_width="match_parent" android:layout_height="match_parent" android:scaleType="fitCenter" android:padding="2dp"
 android:contentDescription="Add expense" android:src="@drawable/expense_mark"/>""")
 Path('res/drawable/expense_mark.xml').write_text("""<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="64dp" android:height="64dp" android:viewportWidth="64" android:viewportHeight="64">
 <path android:fillColor="#1C1E21" android:strokeColor="#2E3136" android:strokeWidth="1" android:pathData="M16,1H48Q63,1 63,16V48Q63,63 48,63H16Q1,63 1,48V16Q1,1 16,1Z"/>
 <path android:fillColor="#D68A24" android:pathData="M21,14L49,19Q52,19.5 51.5,22.5L46.5,51Q46,54 43,53.5L18,49Q15,48.5 15.5,45.5L21,14Z"/>
 <path android:fillColor="#FFF4E0" android:pathData="M18,10L47,15L41.5,47L37.5,44.5L33.5,47.5L29.5,44L25.5,47L21.5,43.5L17,46.5L12,43.5L18,10Z"/>
 <path android:strokeColor="#7D451B" android:strokeWidth="2.2" android:strokeLineCap="round" android:pathData="M21,17L32,19M19.5,24L40,27.5M18.5,29.5L34,32M37.5,32.5L40.5,33M17.5,35L30,37M36.5,38L39.5,38.5M16.5,40.5L32,43"/>
 <path android:fillColor="#F7B224" android:pathData="M52,44A10,10 0,1 1,32,44A10,10 0,1 1,52,44Z"/>
 <path android:strokeColor="#5A2D0C" android:strokeWidth="1.9" android:strokeLineCap="round" android:strokeLineJoin="round" android:pathData="M39,39.5H46M39,42.8H46M42,39.5A2.5,2.5 0,0 1,42,44.5H39.2L44.5,49.5"/>
 </vector>""")
 Path('ExpenseWidget.java').write_text("""package in.tula.money;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
public class ExpenseWidget extends AppWidgetProvider {
 @Override public void onUpdate(Context c,AppWidgetManager manager,int[] ids){
  Intent launch=new Intent(c,Main.class).setAction("in.tula.money.EXPENSE")
   .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
  PendingIntent tap=PendingIntent.getActivity(c,3,launch,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
  RemoteViews view=new RemoteViews(c.getPackageName(),R.layout.add_expense);
  view.setOnClickPendingIntent(R.id.quick_add,tap);
  manager.updateAppWidget(ids,view);
 }
}""")
 Path('Main.java').write_text("""package in.tula.money;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.ContactsContract.CommonDataKinds.Phone;
import android.view.WindowManager;
import android.view.inputmethod.InputMethodManager;
import android.webkit.*;
import android.widget.*;
import org.json.JSONObject;
public final class Main extends Activity {
 private WebView web;
 private boolean loaded, pending, navigating;
 private long lastBack;
 private void handleIntent(Intent intent){
  if("in.tula.money.EXPENSE".equals(intent.getAction())){
   intent.setAction(Intent.ACTION_MAIN);pending=true;
   getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE|WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
   deliver();
  }
 }
 private void deliver(){
  if(loaded&&pending){
   pending=false;
   web.requestFocus();
   web.evaluateJavascript("widgetExpense()",v->{
    web.postDelayed(()->{
     InputMethodManager imm=(InputMethodManager)getSystemService(INPUT_METHOD_SERVICE);
     if(imm!=null){web.requestFocus();imm.showSoftInput(web,InputMethodManager.SHOW_IMPLICIT);}
    },120);
   });
  }
 }
 @Override protected void onNewIntent(Intent i){super.onNewIntent(i);setIntent(i);handleIntent(i);}
 @Override public void onBackPressed(){stepBack();}
 private void stepBack(){
  if(navigating)return;
  if(!loaded||web==null){finish();return;}
  navigating=true;
  web.evaluateJavascript("typeof backStep==='function' && backStep()",r->{
   navigating=false;
   if(!"true".equals(r)){
    long now=android.os.SystemClock.uptimeMillis();
    if(now-lastBack<2000){finish();}
    else{lastBack=now;Toast.makeText(this,"Press back again to exit",Toast.LENGTH_SHORT).show();}
   }
  });
 }
 private void installFrame(){
  FrameLayout root=new FrameLayout(this);
  root.setBackgroundColor(0xff090a0b);
  root.addView(web,new FrameLayout.LayoutParams(-1,-1));
  if(android.os.Build.VERSION.SDK_INT>=30){
   getWindow().setDecorFitsSystemWindows(false);
   getWindow().setStatusBarColor(0);
   getWindow().setNavigationBarColor(0);
   root.setOnApplyWindowInsetsListener((v,i)->{
    android.graphics.Insets safe=i.getInsets(android.view.WindowInsets.Type.systemBars()|
     android.view.WindowInsets.Type.displayCutout()|android.view.WindowInsets.Type.ime());
    v.setPadding(safe.left,safe.top,safe.right,safe.bottom);
    return android.view.WindowInsets.CONSUMED;
   });
  }
  setContentView(root);
  root.requestApplyInsets();
  if(android.os.Build.VERSION.SDK_INT>=33)
    getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,this::stepBack);
 }

 private void message(String s){Toast.makeText(this,s,Toast.LENGTH_LONG).show();}
 public final class Picker {
  @JavascriptInterface public void pick(){
   runOnUiThread(()->{
    try{startActivityForResult(new Intent(Intent.ACTION_PICK,Phone.CONTENT_URI),7);}
    catch(RuntimeException ex){message("Enter a name and number manually.");}
   });
  }
 }
 @Override protected void onCreate(Bundle state){
  super.onCreate(state);
  try{
   web=new WebView(this);
   web.setFocusable(true);
   web.setFocusableInTouchMode(true);
   web.setBackgroundColor(0xff101110);
   WebSettings s=web.getSettings();
   s.setJavaScriptEnabled(true);
   s.setDomStorageEnabled(true);
   s.setAllowFileAccess(false);
   s.setAllowContentAccess(false);
   s.setBlockNetworkLoads(true);
   web.setWebChromeClient(new WebChromeClient());
   web.setWebViewClient(new WebViewClient(){
    @Override public void onPageFinished(WebView v,String url){if("file:///android_asset/index.html".equals(url)){loaded=true;deliver();}}
    @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
     Uri u=r.getUrl();
     if(r.isForMainFrame() && r.hasGesture() && "https".equals(u.getScheme()) && "wa.me".equals(u.getHost())){
      try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(RuntimeException ex){message("Cannot open WhatsApp.");}
     }
     return true;
    }
   });
   web.addJavascriptInterface(new Picker(),"Tula");
   installFrame();handleIntent(getIntent());
   web.loadUrl("file:///android_asset/index.html");
  }catch(RuntimeException ex){
   android.util.Log.e("Tula","WebView startup",ex);
   TextView t=new TextView(this);t.setText("Tula could not start Android WebView. Check that Android System WebView is enabled and up to date.");t.setPadding(48,128,48,48);setContentView(t);
  }
 }
 @Override protected void onActivityResult(int req,int result,Intent data){
  super.onActivityResult(req,result,data);
  if(req!=7||result!=RESULT_OK||data==null||data.getData()==null)return;
  try(Cursor c=getContentResolver().query(data.getData(),new String[]{Phone.DISPLAY_NAME,Phone.NUMBER},null,null,null)){
   if(c!=null&&c.moveToFirst())web.evaluateJavascript("receiveContact("+JSONObject.quote(c.getString(0))+","+JSONObject.quote(c.getString(1))+")",null);
  }catch(RuntimeException ex){message("Could not read contact. Enter details manually.");}
 }
}""")
 run(bt/'aapt2','compile','--dir','res','-o','res.zip')
 run(bt/'aapt2','link','--java','generated','-I',jar,'--manifest','AndroidManifest.xml','-A','assets','-o','base.apk','res.zip')
 run('javac','-source','8','-target','8','-classpath',jar,'-d','classes','Main.java','ExpenseWidget.java',*Path('generated').rglob('R.java'))
 run(bt/'d8','--lib',jar,'--min-api','26','--output','.',*Path('classes').rglob('*.class'))
 with zipfile.ZipFile('base.apk','a') as z:z.write('classes.dex')
 run(bt/'zipalign','-f','4','base.apk','aligned.apk')
 os.environ['TULA_PASS']=secrets.token_hex(24)
 run('keytool','-genkeypair','-keystore','test.p12','-storepass:env','TULA_PASS','-alias','test','-keyalg','RSA','-keysize','2048','-validity','7300','-dname','CN=Tula Offline Test')
 out=root/'Tula-0.4.apk'
 run(bt/'apksigner','sign','--ks','test.p12','--ks-pass','env:TULA_PASS','--out',out,'aligned.apk')
 run(bt/'apksigner','verify','--verbose',out)
 run(bt/'aapt','dump','badging',out)
 assert zipfile.ZipFile(out).read('assets/index.html')==(root/'tula/index.html').read_bytes()
 print(hashlib.sha256(out.read_bytes()).hexdigest())
 os.chdir(root)
