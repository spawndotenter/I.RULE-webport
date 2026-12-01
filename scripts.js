// gml_GlobalScript_0.gml
$INIT.push(function(){ const s0 = $G;
$F.__init_action.call(s0);
});
// gml_GlobalScript_1.gml
$INIT.push(function(){ const s0 = $G;
$F.__init_d3d.call(s0);
});
// gml_GlobalScript_2.gml
$INIT.push(function(){ const s0 = $G;
$F.__init_global.call(s0);
});
// gml_GlobalScript_3.gml
$INIT.push(function(){ const s0 = $G;
$F.__global_object_depths.call(s0);
});
// gml_GlobalScript_Controls.gml
$F.is_gamepad = function(){ const s0 = this;
{
return false;
}
};
$F.is_keyboard = function(){ const s0 = this;
{
return false;
}
};
$F.mouse_ui_clicked = function(){ const s0 = this;
{
if ($t(($G.is_mobile_val))) {
for (var i = 0; (i < 4); (i++)) {
if ($t(($f.device_mouse_check_button_released.call(s0,i,(1))))) { return true; }
}
return false;
}
return $f.mouse_check_button_pressed.call(s0,(1));
}
};
$F.scr_gamepad_key_name = function(arg0){ const s0 = this;
{
switch ((arg0)) {
case 32773: {
return "LEFT SHOULDER";
}
case 32774: {
return "RIGHT SHOULDER";
}
case 32775: {
return "LEFT SHOULDER B.";
}
case 32776: {
return "RIGHT SHOULDER B.";
}
case 32769: {
return "FACE 1";
}
case 32770: {
return "FACE 2";
}
case 32771: {
return "FACE 3";
}
case 32772: {
return "FACE 4";
}
case 32782: {
return "DPAD DOWN";
}
case 32781: {
return "DPAD UP";
}
case 32784: {
return "DPAD RIGHT";
}
case 32783: {
return "DPAD LEFT";
}
case 32778: {
return "START";
}
case 32777: {
return "SELECT";
}
default: {
return "unknown";
}
}
}
};
$F.scr_key_name = function(arg0){ const s0 = this;
{
switch ((arg0)) {
case 1: {
return "LMB";
}
case 2: {
return "RMB";
}
case 3: {
return "MIDDLE";
}
case 16: {
return "SHIFT";
}
case 17: {
return "CTRL";
}
case 13: {
return "ENTER";
}
case 32: {
return "SPACE";
}
case 18: {
return "ALT";
}
case 46: {
return "DELETE";
}
case 35: {
return "END";
}
case 9: {
return "TAB";
}
case 27: {
return "ESC";
}
case 192: {
return "~";
}
case 47: {
return "/";
}
case 38: {
return "UP";
}
case 40: {
return "DOWN";
}
case 37: {
return "LEFT";
}
case 39: {
return "RIGHT";
}
}
if ($t(((($t((((arg0 >= 65) && (arg0 <= 90)))) || $t((((arg0 >= 48) && (arg0 <= 57))))) || (arg0 == 47))))) { return $f.chr.call(s0,arg0); }
if ($t((((arg0 >= 112) && (arg0 <= 123))))) {
var f = (arg0 - 112);
return ("F" + $f.string.call(s0,(f + 1)));
}
return "??";
}
};
$F.scrGamepadAnykey = function(){ const s0 = this;
{
if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32773))))) { return 32773; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32774))))) { return 32774; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32775))))) { return 32775; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32776))))) { return 32776; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32769))))) { return 32769; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32770))))) { return 32770; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32771))))) { return 32771; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32772))))) { return 32772; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32782))))) { return 32782; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32781))))) { return 32781; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32784))))) { return 32784; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32783))))) { return 32783; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32778))))) { return 32778; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32777))))) { return 32777; } else { if ($t(($f.keyboard_check_pressed.call(s0,(32))))) { return 32769; } else { if ($t(($f.gamepad_button_check_pressed.call(s0,0,(32779))))) { return 32779; } else { if ($t(($f.keyboard_check_pressed.call(s0,32780)))) { return 32780; } } } } } } } } } } } } } } } } }
return (-(1));
}
};
// gml_GlobalScript_DebugStuff.gml
$F.print = function(){ const s0 = this;
{
var str = $f.string.call(s0,arguments[0]);
for (var __arg = 1; (__arg < arguments.length); (__arg++)) { str += ((" " + $f.string.call(s0,arguments[__arg]))); }
$f.show_debug_message.call(s0,str);
$f.array_push.call(s0,$G.consoleHistory,str);
$f.array_push.call(s0,$G.consoleColor,12632256);
if ($t((($f.array_length.call(s0,$G.consoleHistory) > 30)))) {
$f.array_delete.call(s0,$G.consoleHistory,0,1);
$f.array_delete.call(s0,$G.consoleColor,0,1);
}
}
};
$F.print_color = function(arg0,arg1 = 16777215){ const s0 = this;
{
$f.array_push.call(s0,$G.consoleHistory,$f.string.call(s0,arg0));
$f.array_push.call(s0,$G.consoleColor,arg1);
if ($t((($f.array_length.call(s0,$G.consoleHistory) > 30)))) {
$f.array_delete.call(s0,$G.consoleHistory,0,1);
$f.array_delete.call(s0,$G.consoleColor,0,1);
}
$f.show_debug_message.call(s0,arg0);
}
};
$F.str_split = function(arg0,arg1){ const s0 = this;
{
var len = $f.string_length.call(s0,arg0);
var result = [];
var str = "";
for (var pos = 1; (pos <= len); (pos++)) {
var char = $f.string_char_at.call(s0,arg0,pos);
if ($t(((arg1 == "")))) {
$f.array_push.call(s0,result,char);
} else { if ($t(((char == arg1)))) {
$f.array_push.call(s0,result,str);
str = "";
} else {
str += char;
} }
}
$f.array_push.call(s0,result,str);
return result;
}
};
$F.file_write = function(arg0,arg1){ const s0 = this;
{
var f = $f.file_text_open_write.call(s0,arg0);
$f.file_text_write_string.call(s0,f,arg1);
$f.file_text_close.call(s0,f);
}
};
$F.struct_keys = function(arg0){ const s0 = this;
{
return $f.variable_struct_get_names.call(s0,arg0);
}
};
$F.handle_console_command = function(arg0){ const s0 = this;
{
var cmd = $F.str_split.call(s0,$f.string_lower.call(s0,arg0)," ");
var commands = {help:"Definitely helps you",clear:"Clears the console",restart:"Restarts the game",card:"Sets card in your hand",active:"Gives an active item",stage:"Moves you to given stage (by number)",unlock:"Unlocks an achievement (by number)",godspeed:"Speed everyting up",killall:"Kills everything",mobiletest:"Toggle/disable mobile version mode",spawn:"Spawn an object instance at mouse position",bind:"Bind a command to your LMB",griddebug:"Toggle debug grid rendering",item1:"Give yourself Tier 1 item",item2:"Give yourself Tier 2 item",givebaby:"Give yourself a baby"};
if ($t(($G.commandBinding))) {
$F.print_color.call(s0,(("Bound \"" + arg0) + "\" to LMB"),65535);
$F.print_color.call(s0,"Press RMB to discard bind",8421504);
$G.boundCommand = arg0;
$G.commandBinding = false;
return undefined;
}
switch ((cmd[0])) {
case "help": {
$F.print_color.call(s0,"All commands available:",65535);
var names = $F.struct_keys.call(s0,commands);
for (var i = 0; (i < $f.array_length.call(s0,names)); (i++)) {
var name = names[i];
$F.print_color.call(s0,((name + " - ") + $f.variable_struct_get.call(s0,commands,name)));
}
break;
}
case "restart": {
$F.print_color.call(s0,"Restaring the game...",8421504);
$F.s_play.call(s0,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
$G.superrestart = true;
break;
}
case "reset": {
$f.game_restart.call(s0);
break;
}
case "clear": {
$G.consoleHistory = [];
$G.consoleColor = [];
break;
}
case "unlock": {
if ($t((($f.array_length.call(s0,cmd) > 1)))) { $F.checkAchievement.call(s0,$F.checkAchievementNumber.call(s0,$f.real.call(s0,(cmd[1] - 1))),true,true); } else { $F.print_color.call(s0,"This command requires at least one argument",255); }
break;
}
case "card": {
if ($t((($f.array_length.call(s0,cmd) > 1)))) {
$G.mouse_type = $f.real.call(s0,cmd[1]);
$F.print_color.call(s0,"Card given",8421504);
} else {
$F.print_color.call(s0,"This command requires at least one argument",255);
}
break;
}
case "shop": {
if ($t((($B.room != (1/*r_game*/))))) { break; }
$F.handle_console_command.call(s0,("stage " + $f.string.call(s0,($f.floor.call(s0,(1 + (($G.level / 4)))) * 4))));
for (const s1 of $with(s0, ($F.instance_create.call(s0,0,0,(104/*o_reward*/))))) {
s1.timer = 1;
s1.toBrazil = 1;
}
break;
}
case "spawn": {
if ($t((($f.array_length.call(s0,cmd) > 1)))) {
var obj = $f.asset_get_index.call(s0,cmd[1]);
if ($t(((!($t($f.object_exists.call(s0,obj))))))) { obj = $f.asset_get_index.call(s0,("o_" + cmd[1])); }
if ($t(($f.object_exists.call(s0,obj)))) {
var inst = $F.instance_create.call(s0,$G.cursorx,$G.cursory,obj);
$F.print_color.call(s0,(((("Instance " + $f.string.call(s0,inst)) + " of ") + cmd[1]) + " spawned"));
} else {
$F.print_color.call(s0,(cmd[1] + " is not a known object"));
}
} else {
$F.print_color.call(s0,"This command requires at least one argument",255);
}
break;
}
case "active": {
if ($t((($f.array_length.call(s0,cmd) > 1)))) {
$G.currentActive = $f.real.call(s0,cmd[1]);
if ($t((($G.currentActive < 1000)))) { $G.currentActive += 1000; }
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t((((s1.type >= 1000) && (s1.type < 10000))))) { $f.instance_destroy.call(s1); }
}
s0.ac = $F.instance_create.call(s0,((s0.x + 45) + 22),((s0.y + 315) + 22),(18/*o_card*/));
s0.ac.offset_type = 1;
s0.ac.type = $G.currentActive;
s0.ac.image_index = ($G.currentActive - 1000);
s0.ac.sprite_index = (7/*ui_item_active*/);
s0.ac.price = $F.get_baby_data.call(s0,"price",$G.currentActive);
s0.ac.charge_max = $F.get_baby_data.call(s0,"charge",$G.currentActive);
s0.ac.charge = s0.ac.charge_max;
s0.ac.card_slot = (-(1));
if ($t((($G.currentActive == 1012)))) { s0.ac.canBeCharged = false; }
if ($t((($G.currentActive == 1015)))) {
s0.ac.canBeCharged = false;
s0.ac.canBeUsed = false;
$G.hearts += 150;
}
for (const s1 of $with(s0, ((15/*o_control*/)))) { $f.event_user.call(s1,1); }
} else {
$F.print_color.call(s0,"This command requires at least one argument",255);
}
break;
}
case "stage": {
if ($t((($f.array_length.call(s0,cmd) > 1)))) {
$f.audio_stop_all.call(s0);
$F.clear_room.call(s0);
$F.start_new_level.call(s0,$f.real.call(s0,cmd[1]),($t((($f.array_length.call(s0,cmd) > 2))) ? $f.real.call(s0,cmd[2]) : $G.loop));
} else {
$F.print_color.call(s0,"This command requires at least one argument",255);
}
break;
}
case "exportsprites": {
var skip = 0;
var i = 0;
while ($t((((++skip) < 100)))) {
if ($t(((i == (327/*s_empty*/))))) {
(i++);
continue;
}
if ($t(($f.sprite_exists.call(s0,i)))) {
if ($t(((((!($t($f.sprite_get_width.call(s0,i)))) || (!($t($f.sprite_get_height.call(s0,i))))) || (!($t($f.sprite_get_number.call(s0,i)))))))) {
$F.print.call(s0,"Sprite",$f.sprite_get_name.call(s0,i),"has invalid width/height");
continue;
}
try {
$F.sprite_save_striped.call(s0,i,(((("exportsprites/" + $f.sprite_get_name.call(s0,i)) + "_strip") + $f.string.call(s0,$f.sprite_get_number.call(s0,i))) + ".png"));
} catch (e) {
$F.print.call(s0,$f.sprite_get_name.call(s0,i),"ERROR",e.message);
}
skip = 0;
}
(i++);
}
break;
}
case "godspeed": {
$G.gSpeed = 10;
break;
}
case "speed": {
$G.gSpeed = $f.real.call(s0,cmd[1]);
break;
}
case "killall": {
$G.debugKillAll = (!($t($G.debugKillAll)));
$F.print_color.call(s0,($t($G.debugKillAll) ? "Killing every being" : "Killing every nothing"));
break;
}
case "mobiletest": {
$G.is_mobile_val = (!($t($G.is_mobile_val)));
$F.print_color.call(s0,($t($G.is_mobile_val) ? "You're now in mobile mode." : "You're now in normal mode!"),65535);
if ($t(($G.is_mobile_val))) { $f.window_set_cursor.call(s0,(0)); } else { $f.window_set_cursor.call(s0,(-1)); }
break;
}
case "statedelete": {
if ($t(($F.game_state_exists.call(s0)))) {
$F.game_state_delete.call(s0);
$F.print_color.call(s0,"Deleted game state");
} else {
$F.print_color.call(s0,"No game state found");
}
break;
}
case "bind": {
if ($t((($f.array_length.call(s0,cmd) > 1)))) {
$G.boundCommand = $f.string_delete.call(s0,arg0,1,5);
$F.print_color.call(s0,(("Bound \"" + $G.boundCommand) + "\" to LMB"),65535);
$F.print_color.call(s0,"Press RMB to discard bind",8421504);
} else {
$F.print_color.call(s0,"Type any command: (it won't be executed right now)",65535);
$G.commandBinding = true;
}
break;
}
case "griddebug": {
$G.gridDebug = (!($t($G.gridDebug)));
$F.print_color.call(s0,($t($G.gridDebug) ? "Grid shown" : "Grid hidden"));
break;
}
case "money": {
$G.money = 990;
break;
}
case "hearts": {
$G.hearts = 9900;
break;
}
case "item1": {
for (const s1 of $with(s0, ((15/*o_control*/)))) {
if ($t((($f.array_length.call(s1,cmd) > 1)))) {
$f.ds_list_add.call(s1,s1.myitemsTier1,cmd[1]);
var s = $f.audio_play_sound.call(s1,(178/*s_pill_good*/),0,0);
$f.audio_sound_gain.call(s1,s,0.25,0);
$F.print_color.call(s1,("Given " + $F.loc.call(s1,("it1name" + $f.string.call(s1,cmd[1])))));
} else {
$F.print_color.call(s1,"This command requires at least one argument",255);
}
}
break;
}
case "item2": {
for (const s1 of $with(s0, ((15/*o_control*/)))) {
if ($t((($f.array_length.call(s1,cmd) > 1)))) {
$f.ds_list_add.call(s1,s1.myitemsTier2,cmd[1]);
var s = $f.audio_play_sound.call(s1,(178/*s_pill_good*/),0,0);
$f.audio_sound_gain.call(s1,s,0.25,0);
$F.print_color.call(s1,("Given " + $F.loc.call(s1,("it2name" + $f.string.call(s1,cmd[1])))));
} else {
$F.print_color.call(s1,"This command requires at least one argument",255);
}
}
break;
}
case "noanims": {
$G.fastMode = (!($t($G.fastMode)));
$F.save_data_global.call(s0,"fastMode",$G.fastMode);
break;
}
case "givebaby": {
for (const s1 of $with(s0, ((15/*o_control*/)))) {
if ($t((($f.array_length.call(s1,cmd) > 1)))) {
$f.ds_list_add.call(s1,s1.availablebabies,cmd[1]);
var s = $f.audio_play_sound.call(s1,(178/*s_pill_good*/),0,0);
$f.audio_sound_gain.call(s1,s,0.25,0);
$F.print_color.call(s1,("Given " + $F.loc.call(s1,("cardName" + $f.string.call(s1,cmd[1])))));
} else {
$F.print_color.call(s1,"This command requires at least one argument",255);
}
}
break;
}
case "infchargers": {
$G.infchargers = (!($t($G.infchargers)));
$F.print_color.call(s0,($t($G.infchargers) ? "Killing every dangerous enemy" : "Disabled"));
break;
}
default: {
$F.print_color.call(s0,"Unknown command",4210752);
break;
}
}
}
};
$INIT.push(function(){ const s0 = $G;
$G.modBabies = {};
$G.modItems1 = {};
$G.modItems2 = {};
$G.modActives = {};
$G.modPills = {};
$G.consoleHistory = [];
$G.consoleColor = [];
$G.consoleActive = 0;
$G.debugKillAll = 0;
$G.commandBinding = 0;
$G.boundCommand = "";
$G.gridDebug = 0;
$G.infchargers = 0;
});
// gml_GlobalScript_ExtraFunctions.gml
$F.struct_clone = function(arg0,arg1 = 1){ const s0 = this;
{
var names = $f.variable_struct_get_names.call(s0,arg0);
var struct = {};
for (var i = 0; (i < $f.array_length.call(s0,names)); (i++)) {
var name = names[i];
var val = $f.variable_struct_get.call(s0,arg0,name);
if ($t((((!($t(arg1))) && $t($F.__is_undefined_override.call(s0,val)))))) { continue; }
$f.variable_struct_set.call(s0,struct,name,val);
}
return struct;
}
};
$F.foreach = function(arg0,arg1){ const s0 = this;
{
var _type = ($t(((arguments.length > 2))) ? arguments[2] : undefined);
if ($t(($f.is_array.call(s0,arg0)))) {
for (var __iterator = 0; (__iterator < $f.array_length.call(s0,arg0)); (__iterator++)) { arg1(arg0[__iterator],__iterator,arg0); }
return arg0;
}
if ($t(($f.is_struct.call(s0,arg0)))) {
var _names = $f.variable_struct_get_names.call(s0,arg0);
var _key = _names[0];
for (var __iterator = 0; (__iterator < $f.array_length.call(s0,_names)); (__iterator++)) {
_key = _names[__iterator];
arg1($f.variable_struct_get.call(s0,arg0,_key),_key,arg0);
}
return arg0;
}
switch ((_type)) {
case "list": {
for (var __iterator = 0; (__iterator < $f.array_length.call(s0,arg0)); (__iterator++)) { arg1(arg0[__iterator],__iterator,arg0); }
return arg0;
}
case "map": {
var _key = $f.ds_map_find_first.call(s0,arg0);
while ($t(((!($t($F.__is_undefined_override.call(s0,$f.ds_map_find_value.call(s0,arg0,_key)))))))) {
arg1($f.ds_map_find_value.call(s0,arg0,_key),_key,arg0);
_key = $f.ds_map_find_next.call(s0,arg0,_key);
}
return arg0;
}
}
return undefined;
}
};
$F.struct_merge_instance = function(arg0,arg1){ const s0 = this;
{
if ($t((($t($F.__is_undefined_override.call(s0,arg0)) || $t($F.__is_undefined_override.call(s0,arg1)))))) { return undefined; }
var keys = $f.variable_struct_get_names.call(s0,arg0);
for (var i = 0; (i < $f.array_length.call(s0,keys)); (i++)) {
var key = keys[i];
$f.variable_struct_set.call(s0,arg1,key,$f.variable_struct_get.call(s0,arg0,key));
}
}
};
$F.struct_secure_save = function(arg0,arg1){ const s0 = this;
{
var data = $f.base64_encode.call(s0,$f.json_stringify.call(s0,arg1));
var buff = $f.buffer_create.call(s0,1,(1),1);
$f.buffer_write.call(s0,buff,(11),data);
var buff2 = $f.buffer_compress.call(s0,buff,0,$f.buffer_get_size.call(s0,buff));
$f.buffer_save.call(s0,buff2,arg0);
$f.buffer_delete.call(s0,buff);
$f.buffer_delete.call(s0,buff2);
}
};
$F.struct_secure_load = function(arg0){ const s0 = this;
{
if ($t(((!($t($f.file_exists.call(s0,arg0))))))) { return undefined; }
try {
var buff = $f.buffer_load.call(s0,arg0);
var buff2 = $f.buffer_decompress.call(s0,buff);
var data = $f.base64_decode.call(s0,$f.buffer_read.call(s0,buff2,(11)));
$f.buffer_delete.call(s0,buff);
$f.buffer_delete.call(s0,buff2);
return $f.json_parse.call(s0,data);
} catch (e) {
$F.print.call(s0,("Failed to load " + arg0),e.message);
}
return undefined;
}
};
$F.array_join = function(arg0,arg1 = "_"){ const s0 = this;
{
var r = "";
var l = $f.array_length.call(s0,arg0);
for (var i = 0; (i < l); (i++)) {
r += $f.string.call(s0,arg0[i]);
if ($t(((((i + 1)) < l)))) { r += arg1; }
}
return r;
}
};
$F.method_execute = function(arg0,arg1 = undefined){ const s0 = this;
{
if ($t(((arg0 == undefined)))) { return; }
var m = $f.method.call(s0,s0.id,arg0);
switch ((arguments.length)) {
case 2: {
return m(arguments[1]);
}
case 3: {
return m(arguments[1],arguments[2]);
}
case 4: {
return m(arguments[1],arguments[2],arguments[3]);
}
case 5: {
return m(arguments[1],arguments[2],arguments[3],arguments[4]);
}
case 6: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5]);
}
case 7: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6]);
}
case 8: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7]);
}
case 9: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8]);
}
case 10: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9]);
}
case 11: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10]);
}
case 12: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11]);
}
case 13: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12]);
}
case 14: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13]);
}
case 15: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14]);
}
case 16: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15]);
}
case 17: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16]);
}
case 18: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17]);
}
case 19: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18]);
}
case 20: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19]);
}
case 21: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20]);
}
case 22: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21]);
}
case 23: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22]);
}
case 24: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22],arguments[23]);
}
case 25: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22],arguments[23],arguments[24]);
}
case 26: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22],arguments[23],arguments[24],arguments[25]);
}
case 27: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22],arguments[23],arguments[24],arguments[25],arguments[26]);
}
case 28: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22],arguments[23],arguments[24],arguments[25],arguments[26],arguments[27]);
}
case 29: {
return m(arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7],arguments[8],arguments[9],arguments[10],arguments[11],arguments[12],arguments[13],arguments[14],arguments[15],arguments[16],arguments[17],arguments[18],arguments[19],arguments[20],arguments[21],arguments[22],arguments[23],arguments[24],arguments[25],arguments[26],arguments[27],arguments[28]);
}
}
return m();
}
};
$F.range = function(arg0,arg1){ const s0 = this;
{
var r = [];
if ($t(((arg0 > arg1)))) {
var t = arg0;
arg0 = arg1;
arg1 = t;
}
for (var i = arg0; (i <= arg1); (i++)) { $f.array_push.call(s0,r,i); }
return r;
}
};
$F.array_delete_val = function(arg0,arg1){ const s0 = this;
{
var l = $f.array_length.call(s0,arg0);
for (var i = 0; (i < l); (i++)) {
if ($t(((arg0[i] == arg1)))) {
$f.array_delete.call(s0,arg0,i,1);
return i;
}
}
return (-(1));
}
};
// gml_GlobalScript_GridStuff.gml
$F.grid_pattern_set = function(arg0,arg1){ const s0 = this;
{
$f.variable_struct_set.call(s0,$G.GridPattern_val,$f.string.call(s0,arg0),arg1);
}
};
$F.gridfuncStraight = function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ((arg1 == arg3) && (arg2 > arg0));
}
};
$F.gridfunc3by3 = function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ((((arg2 >= ((arg0 - 1))) && (arg3 >= ((arg1 - 1)))) && (arg2 <= ((arg0 + 1)))) && (arg3 <= ((arg1 + 1))));
}
};
$F.gridfuncBasicDefensive = function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ((arg1 == arg3) && $t((((arg0 == arg2) || $t((((((arg0 + 1)) == arg2) && $t($F.check_item.call(s0,1,6)))))))));
}
};
$F.scr_grid_highlighting = function(){ const s0 = this;
{
var babyType = $f.string.call(s0,$G.mouse_type);
var px = $div($G.cursorx,45);
var py = $div($G.cursory,45);
var sx = (px * 45);
var sy = (py * 45);
if ($t((($G.mouse_type == 13)))) {
var behind = $f.collision_line.call(s0,(px * 45),(((py * 45)) + 22),(((px * 45)) - 45),(((py * 45)) + 22),(23/*o_baby*/),0,1);
if ($t((($t($f.instance_exists.call(s0,behind)) && $t(behind.replicable))))) { babyType = $f.string.call(s0,behind.type); }
}
if ($t((($G.mouse_type == 1009)))) { babyType = $G.babyPacked; }
var gridfunc = $f.variable_struct_get.call(s0,$G.GridPattern_val,babyType);
for (const s1 of $with(s0, ((6/*o_spot_grid*/)))) { s1.highlight = 0; }
var meetingbaby = $f.collision_rectangle.call(s0,sx,sy,(sx + 45),(sy + 45),(23/*o_baby*/),0,1);
var meetingspot = $f.collision_rectangle.call(s0,sx,sy,(sx + 45),(sy + 45),(17/*o_spot*/),0,1);
if ($t((($t(meetingspot) && (meetingspot.object_index != (17/*o_spot*/)))))) { meetingspot = (-(4)); }
var meetingunusual = $f.collision_rectangle.call(s0,sx,sy,(sx + 45),(sy + 45),(71/*o_unusualFloor*/),0,1);
if ($t((((($t(meetingunusual) && $t(meetingspot)) && $t(meetingspot.minecart)) && $t($F.instance_is.call(s0,meetingunusual,(72/*o_rail*/))))))) { meetingunusual = (-(4)); }
if ($t(((($t(meetingbaby) || (!($t(meetingspot)))) || $t(meetingunusual))))) { return; }
if ($t(((((!($t($F.__is_undefined_override.call(s0,gridfunc)))) && (px >= 4)) && $t(py))))) {
for (const s1 of $with(s0, ((6/*o_spot_grid*/)))) { s1.highlight = gridfunc(px,py,$div(s1.x,45),$div(s1.y,45)); }
}
}
};
$INIT.push(function(){ const s0 = $G;
$G.GridPattern_val = {};
var straightFellas = [2,9,13,16,17,18,19,21,28,30,34,36,39,40,41,44];
for (var i = 0; (i < $f.array_length.call(s0,straightFellas)); (i++)) { $F.grid_pattern_set.call(s0,straightFellas[i],$F.gridfuncStraight); }
$F.grid_pattern_set.call(s0,4,$F.gridfuncBasicDefensive);
$F.grid_pattern_set.call(s0,6,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ((arg0 == arg2) || (arg1 == arg3));
}
}));
$F.grid_pattern_set.call(s0,7,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ($t((((arg1 == ((arg3 + 1))) || (arg1 == ((arg3 - 1)))))) && (arg2 >= arg0));
}
}));
$F.grid_pattern_set.call(s0,8,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (($f.abs.call(s0,(arg0 - arg2)) == $f.abs.call(s0,(arg1 - arg3))) && (arg2 > arg0));
}
}));
$F.grid_pattern_set.call(s0,10,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,11,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,14,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (((arg1 >= ((arg3 - 1))) && (arg1 <= ((arg3 + 1)))) && (arg2 > arg0));
}
}));
$F.grid_pattern_set.call(s0,10,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,12,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,22,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ((((arg2 >= ((arg0 - 2))) && (arg3 >= ((arg1 - 2)))) && (arg2 <= ((arg0 + 2)))) && (arg3 <= ((arg1 + 2))));
}
}));
$F.grid_pattern_set.call(s0,23,$F.gridfuncBasicDefensive);
$F.grid_pattern_set.call(s0,25,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
var abel = ((arg1 == arg3) && (arg2 > arg0));
var ghost = ((arg1 == ((7 - arg3))) && (((14 - arg2)) > ((arg0 - 4))));
return ($t(abel) || $t(ghost));
}
}));
$F.grid_pattern_set.call(s0,26,$F.gridfuncBasicDefensive);
$F.grid_pattern_set.call(s0,27,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (($t((((arg1 >= ((arg3 - 1))) && (arg1 <= ((arg3 + 1)))))) && (arg2 > arg0)) && (arg2 <= ((arg0 + 2))));
}
}));
$F.grid_pattern_set.call(s0,31,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ((arg2 <= ((arg0 + 1))) && (arg2 >= ((arg0 - 1))));
}
}));
$F.grid_pattern_set.call(s0,35,$F.gridfuncBasicDefensive);
$F.grid_pattern_set.call(s0,38,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (((arg1 == arg3) && (arg0 < arg2)) && (((arg0 + 4)) > arg2));
}
}));
$F.grid_pattern_set.call(s0,42,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return ($t((((((arg0 != arg2) && $t((((arg1 == ((arg3 - 1))) || (arg1 == ((arg3 + 1))))))) && (arg2 > arg0)) && (arg2 <= ((arg0 + 2)))))) || $t((((arg1 == arg3) && $t((((arg0 == arg2) || $t((((((arg0 + 1)) == arg2) && $t($F.check_item.call(s0,1,6))))))))))));
}
}));
$F.grid_pattern_set.call(s0,43,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,45,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (((arg0 != arg2) && (arg1 == arg3)) && (arg2 == ((arg0 + 1))));
}
}));
$F.grid_pattern_set.call(s0,1001,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,1006,$F.gridfunc3by3);
$F.grid_pattern_set.call(s0,1010,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (arg1 == arg3);
}
}));
$F.grid_pattern_set.call(s0,1011,$bind(s0, function(arg0,arg1,arg2,arg3){ const s0 = this;
{
return (arg0 == arg2);
}
}));
});
// gml_GlobalScript_JSON.gml
$F.json_open = function(arg0){ const s0 = this;
{
var data = $f.variable_struct_get.call(s0,$G.json_data_cache,arg0);
if ($t(($F.__is_undefined_override.call(s0,data)))) {
try {
var str = $F.file_read.call(s0,arg0);
data = $f.json_parse.call(s0,str);
} catch (e) {
data = {};
}
}
if ($t((($G.json_file_current != "")))) { $F.json_close.call(s0); }
$G.json_file_current = arg0;
$G.json_data_current = data;
$f.variable_struct_set.call(s0,$G.json_data_cache,arg0,data);
return data;
}
};
$F.json_close = function(arg0 = $G.json_file_current){ const s0 = this;
{
if ($t(((arg0 == "")))) { return; }
if ($t(((!($t($f.variable_struct_get.call(s0,$G.json_file_changed,$G.json_file_current))))))) { return; }
try {
$F.file_write.call(s0,$G.json_file_current,$f.json_stringify.call(s0,$G.json_data_current,true));
} catch (e) {
$F.print_color.call(s0,"save failed:",e.message);
}
$f.variable_struct_set.call(s0,$G.json_file_changed,$G.json_file_current,undefined);
$G.json_file_current = "";
$G.json_data_current = undefined;
}
};
$F.json_close_all = function(){ const s0 = this;
{
var files = $F.struct_keys.call(s0,$G.json_file_changed);
for (var i = 0; (i < $f.array_length.call(s0,files)); (i++)) {
var file = files[i];
var changed = $f.variable_struct_get.call(s0,$G.json_file_changed,file);
if ($t(((!($t($F.__is_undefined_override.call(s0,changed))))))) { $F.json_close.call(s0,files[i]); }
}
}
};
$F.json_read = function(arg0,arg1 = undefined){ const s0 = this;
{
if ($t((($G.json_data_current == undefined)))) { return; }
var res = $f.variable_struct_get.call(s0,$G.json_data_current,arg0);
if ($t(((res == null)))) { res = undefined; }
return (res ?? arg1);
}
};
$F.json_write = function(arg0,arg1){ const s0 = this;
{
if ($t((($G.json_data_current == undefined)))) { return; }
$f.variable_struct_set.call(s0,$G.json_data_current,arg0,arg1);
$f.variable_struct_set.call(s0,$G.json_file_changed,$G.json_file_current,true);
return arg1;
}
};
$F.ini_to_json = function(arg0){ const s0 = this;
{
var data = {};
var len = $f.string_length.call(s0,arg0);
var word = "";
var set = "";
var mode = 0;
var start = 1;
var _0 = 48;
var _9 = 57;
var _dot = 46;
var _minus = 45;
var _section = "[data]";
if ($t(($f.string_starts_with.call(s0,arg0,_section)))) { start += $f.string_length.call(s0,_section); }
for (var i = start; (i <= len); (i++)) {
var c = $f.string_char_at.call(s0,arg0,i);
if ($t(((c == "\n")))) { continue; }
if ($t(((c == "\"")))) {
if ($t((mode))) {
if ($t(((set != "")))) {
var number = 1;
for (var o = 1; (o < $f.string_length.call(s0,word)); (o++)) {
c = $f.string_ord_at.call(s0,word,o);
if ($t(((($t((((c < _0) || (c > _9)))) && (c != _dot)) && (c != _minus))))) {
number = 0;
break;
}
}
if ($t((number))) { $f.variable_struct_set.call(s0,data,set,$f.real.call(s0,word)); } else { $f.variable_struct_set.call(s0,data,set,word); }
word = "";
set = "";
}
}
mode = (!($t(mode)));
} else { if ($t(((c == "=")))) {
if ($t(((word == "")))) { continue; }
set = word;
word = "";
} else {
word += c;
} }
}
return data;
}
};
$F.scr_convert_savefiles = function(){ const s0 = this;
{
var a = "";
for (var i = 0; (i <= 3); (i++)) {
var file = (("irule" + $f.string.call(s0,i)) + a);
if ($t(((i == 0)))) { file = "iruleGlobal"; }
if ($t((($t($f.file_exists.call(s0,(file + ".sav"))) && (!($t($f.file_exists.call(s0,(file + ".dat"))))))))) {
$f.show_debug_message.call(s0,(("Converting " + file) + ".sav"));
var data = $F.ini_to_json.call(s0,$F.file_read.call(s0,(file + ".sav")));
$F.file_write.call(s0,(file + ".dat"),$f.json_stringify.call(s0,data,true));
}
if ($t((((i >= 3) && (a == ""))))) {
a = "Run";
i = 0;
}
}
}
};
$F.json_delete = function(arg0){ const s0 = this;
{
$f.variable_struct_set.call(s0,$G.json_file_changed,arg0,false);
if ($t(((!($t($F.__is_undefined_override.call(s0,$G.json_data_current))))))) { $f.variable_struct_set.call(s0,$G.json_data_current,arg0,undefined); }
if ($t(((!($t($F.__is_undefined_override.call(s0,$G.json_data_cache))))))) { $f.variable_struct_set.call(s0,$G.json_data_cache,arg0,undefined); }
$f.file_delete.call(s0,arg0);
}
};
$F.save_get_val = function(arg0,arg1 = undefined){ const s0 = this;
{
$F.json_open.call(s0,$G.currentSaveFile);
return $F.json_read.call(s0,arg0,arg1);
}
};
$F.save_set_val = function(arg0,arg1){ const s0 = this;
{
$F.json_open.call(s0,$G.currentSaveFile);
$F.json_write.call(s0,arg0,arg1);
}
};
$INIT.push(function(){ const s0 = $G;
$G.json_file_current = "";
$G.json_data_current = undefined;
$G.json_data_cache = {};
$G.json_file_changed = {};
});
// gml_GlobalScript_Keymaps.gml
$F.scrKeymapsSetup = function(){ const s0 = this;
{
$G.KeyBindings_val = {fire:[1,32774],spec:[2,32773],swap:[32,32776],pick:[69,32769],horn:[66,32780],chat:[84],north:[87],south:[83],west:[65],east:[68],console:[192]};
}
};
$F.scrOptionsLoadKeymaps = function(){ const s0 = this;
{
var keys = $F.struct_keys.call(s0,$G.KeyBindings_val);
for (var i = 0; (i < $f.array_length.call(s0,keys)); (i++)) {
var key = keys[i];
var control = $f.variable_struct_get.call(s0,$G.KeyBindings_val,key);
(control ??= [])[0] = $F.json_read.call(s0,("keyboard_" + key),control[0]);
if ($t((($f.array_length.call(s0,control) > 1)))) { (control ??= [])[1] = $F.json_read.call(s0,("gamepad_" + key),control[1]); }
$f.variable_struct_set.call(s0,$G.KeyBindings_val,key,control);
}
}
};
$F.scrOptionsSaveKeymaps = function(){ const s0 = this;
{
var keys = $F.struct_keys.call(s0,$G.KeyBindings_val);
for (var i = 0; (i < $f.array_length.call(s0,keys)); (i++)) {
var key = keys[i];
var control = $f.variable_struct_get.call(s0,$G.KeyBindings_val,key);
$F.json_write.call(s0,("keyboard_" + key),control[0]);
if ($t((($f.array_length.call(s0,control) > 1)))) { $F.json_write.call(s0,("gamepad_" + key),control[1]); }
}
}
};
$F.key_check = function(arg0,arg1 = 0){ const s0 = this;
{
var v = $F.keymap_get.call(s0,arg0);
if ($t((((v == (-(1))) || $t((((arg0 != "console") && $t($G.consoleActive)))))))) { return 0; }
if ($t((($t(s0.UberCont.opt_gamepad) && (!($t($G.keymap_get_noconsole_val))))))) {
if ($t(((arg1 == 0)))) { return $f.input_gamepad_check.call(s0,$G.index,v); } else { if ($t(((arg1 == 1)))) { return $f.input_gamepad_check_pressed.call(s0,$G.index,v); } else { if ($t(((arg1 == 2)))) { return $f.input_gamepad_check_released.call(s0,$G.index,v); } } }
return 0;
}
if ($t(((arg1 == 0)))) { return ($t((((v > 6) && $t($f.keyboard_check.call(s0,v))))) || $t((((v <= 6) && $t($f.mouse_check_button.call(s0,v)))))); } else { if ($t(((arg1 == 1)))) { return ($t((((v > 6) && $t($f.keyboard_check_pressed.call(s0,v))))) || $t((((v <= 6) && $t($f.mouse_check_button_pressed.call(s0,v)))))); } else { if ($t(((arg1 == 2)))) { return ($t((((v > 6) && $t($f.keyboard_check_released.call(s0,v))))) || $t((((v <= 6) && $t($f.mouse_check_button_released.call(s0,v)))))); } } }
return 0;
}
};
$F.keymap_get = function(arg0){ const s0 = this;
{
var k = $f.variable_struct_get.call(s0,$G.KeyBindings_val,arg0);
var p = s0.UberCont.opt_gamepad;
if ($t(((k == undefined)))) { return (-(1)); }
$G.keymap_get_noconsole_val = false;
if ($t((($t(p) && ($f.array_length.call(s0,k) == 1))))) {
$G.keymap_get_noconsole_val = true;
p = false;
}
return k[p];
}
};
$INIT.push(function(){ const s0 = $G;
$F.scrKeymapsSetup.call(s0);
});
// gml_GlobalScript_Network.gml
$INIT.push(function(){ const s0 = $G;
$G.is_host = false;
$G.connection = {ip:"127.0.0.1",port:25001};
});
// gml_GlobalScript_RNG.gml
$F.Random = function(arg0){ const s0 = this;
{
s0.next_int = $bind(s0, function(){ const s0 = this;
{
s0.state = (((((1103515245 * s0.state)) + 12345)) % 2147483648);
return s0.state;
}
});
s0.next_float = $bind(s0, function(){ const s0 = this;
{
return (s0.next_int() / 2147483647);
}
});
s0.range = $bind(s0, function(arg0,arg1){ const s0 = this;
{
return (((s0.next_float() * ((arg1 - arg0)))) + arg0);
}
});
s0.irange = $bind(s0, function(arg0,arg1){ const s0 = this;
{
return $f.round.call(s0,s0.range(arg0,arg1));
}
});
s0.rchoose = $bind(s0, function(){ const s0 = this;
{
return arguments[s0.irange(0,(arguments.length - 1))];
}
});
s0.rand = $bind(s0, function(arg0){ const s0 = this;
{
return (s0.next_float() * arg0);
}
});
s0.irand = $bind(s0, function(arg0){ const s0 = this;
{
return $f.round.call(s0,(s0.next_float() * arg0));
}
});
s0.seed = arg0;
s0.state = arg0;
}
};
// gml_GlobalScript_StateHandler.gml
$F.game_state_exists = function(){ const s0 = this;
{
return $f.file_exists.call(s0,(("gamestate_" + $G.currentRunFile) + ".dat"));
}
};
$F.game_state_delete = function(){ const s0 = this;
{
$f.file_delete.call(s0,(("gamestate_" + $G.currentRunFile) + ".dat"));
}
};
$F.game_save_state = function(arg0 = undefined){ const s0 = this;
{
var buff = arg0;
if ($t(($F.__is_undefined_override.call(s0,arg0)))) { buff = $f.buffer_create.call(s0,1,(1),1); }
$f.buffer_write.call(s0,buff,(3),$G.versionBuild);
$f.buffer_write.call(s0,buff,(5),$G.seed);
$f.buffer_write.call(s0,buff,(5),$G.master_rng.state);
$F.buffer_write_s.call(s0,buff,$G.money);
$F.buffer_write_s.call(s0,buff,$G.hearts);
$F.buffer_write_s.call(s0,buff,$G.loop);
$F.buffer_write_s.call(s0,buff,$G.level);
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(6/*o_spot_grid*/)));
$F.game_save_handle_object.call(s0,buff,(6/*o_spot_grid*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(23/*o_baby*/)));
$F.game_save_handle_object.call(s0,buff,(23/*o_baby*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(81/*o_enemy*/)));
$F.game_save_handle_object.call(s0,buff,(81/*o_enemy*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(4/*o_projectile*/)));
$F.game_save_handle_object.call(s0,buff,(4/*o_projectile*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(76/*o_pickup*/)));
$F.game_save_handle_object.call(s0,buff,(76/*o_pickup*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(18/*o_card*/)));
$F.game_save_handle_object.call(s0,buff,(18/*o_card*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(109/*o_charger*/)));
$F.game_save_handle_object.call(s0,buff,(109/*o_charger*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(104/*o_reward*/)));
$F.game_save_handle_object.call(s0,buff,(104/*o_reward*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(16/*o_background*/)));
for (const s1 of $with(s0, ((16/*o_background*/)))) { s1.enemiestodrawdata = $f.ds_list_write.call(s1,s1.enemiestodraw); }
$F.game_save_handle_object.call(s0,buff,(16/*o_background*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(72/*o_rail*/)));
$F.game_save_handle_object.call(s0,buff,(72/*o_rail*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(67/*o_tile*/)));
$F.game_save_handle_object.call(s0,buff,(67/*o_tile*/));
$f.buffer_write.call(s0,buff,(5),$f.instance_number.call(s0,(71/*o_unusualFloor*/)));
$F.game_save_handle_object.call(s0,buff,(71/*o_unusualFloor*/));
var cdata = {wavetimer:$oi(15).wavetimer,totalwaves:$oi(15).totalwaves,charger_alive:$oi(15).charger_alive,level_finished:$oi(15).level_finished,level_started:$oi(15).level_started,enemiesforthenextcoin:$oi(15).enemiesforthenextcoin,hearttimer:$oi(15).hearttimer,salvation:$oi(15).salvation,musictrackpos:$f.audio_sound_get_track_position.call(s0,$oi(15).music1),layertrackpos:$f.audio_sound_get_track_position.call(s0,$oi(15).music2)};
var lists = ["mypills","mybabies","possiblecurses","availablebabies","possiblebabies","mycurses","possiblecurses","possibleitemsTier1","possibleitemsTier2","myitemsTier1","myitemsTier2","myitemsActive","possibleitemsActive","randompills"];
for (var i = 0; (i < $f.array_length.call(s0,lists)); (i++)) {
var key = lists[i];
$f.variable_struct_set.call(s0,cdata,(key + "_data"),$f.ds_list_write.call(s0,$f.variable_instance_get.call(s0,$oi(15).id,key)));
}
$F.buffer_write_s.call(s0,buff,$f.json_stringify.call(s0,cdata));
var globs = ["friendBalled","dropper","babyPackedShootType","babyPackedExtinguished","babyPackedStrong","babyPackedExcited","babyPackedShadowShield","babyPackedSmart","babyPackedhp","babyPacked","friendBalledSprite","noActives","noItems","noMinecarts","hiddenOptionsOnly","noChargersLost","noChads","next_card_number","noCoins","noHearts","noChargers","noChampions","noSpecialPoop","noSpots","disposableCards","onePerWave","fastStart","noShovel","noProps","fallingresource","chargerToken","bossLevel","hardmode","challengeType","pokeGo","maxwaves","noMoreFuckingMeatOnBossLevels"];
var globdata = {};
for (var i = 0; (i < $f.array_length.call(s0,globs)); (i++)) {
var key = globs[i];
$f.variable_struct_set.call(s0,globdata,key,$f.variable_global_get.call(s0,key));
}
$F.buffer_write_s.call(s0,buff,$f.json_stringify.call(s0,globdata));
var compressed = $f.buffer_compress.call(s0,buff,0,$f.buffer_get_size.call(s0,buff));
$f.buffer_delete.call(s0,buff);
$F.print_color.call(s0,(("save state gamestate_" + $G.currentRunFile) + ".dat"));
$f.buffer_save.call(s0,compressed,(("gamestate_" + $G.currentRunFile) + ".dat"));
$f.buffer_delete.call(s0,compressed);
}
};
$F.game_load_state = function(arg0 = 0,arg1 = undefined){ const s0 = this;
{
var status = (0);
var buff = (-(1));
try {
buff = arg1;
if ($t(($F.__is_undefined_override.call(s0,arg1)))) {
var tempbuff = $f.buffer_load.call(s0,(("gamestate_" + $G.currentRunFile) + ".dat"));
buff = $f.buffer_decompress.call(s0,tempbuff);
$f.buffer_delete.call(s0,tempbuff);
}
if ($t((($f.buffer_read.call(s0,buff,(3)) < $G.versionBuild)))) { status = (1); }
$G.seed = $f.buffer_read.call(s0,buff,(5));
$f.random_set_seed.call(s0,$G.seed);
$G.master_rng.state = $f.buffer_read.call(s0,buff,(5));
$G.money = $F.buffer_read_rs.call(s0,buff);
$G.hearts = $F.buffer_read_rs.call(s0,buff);
$G.loop = $F.buffer_read_rs.call(s0,buff);
$G.level = $F.buffer_read_rs.call(s0,buff);
for (const s1 of $with(s0, ((6/*o_spot_grid*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((23/*o_baby*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((81/*o_enemy*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((4/*o_projectile*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((76/*o_pickup*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((18/*o_card*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((109/*o_charger*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((104/*o_reward*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((16/*o_background*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
var num = $f.buffer_read.call(s0,buff,(5));
for (let $r1 = 0, $r1n = (num); $r1 < $r1n; $r1++) { $F.game_load_handle_object.call(s0,buff); }
for (const s1 of $with(s0, ((6/*o_spot_grid*/)))) {
s1.image_alpha = 0;
s1.mouse_enter = false;
}
num = $f.buffer_read.call(s0,buff,(5));
for (let $r2 = 0, $r2n = (num); $r2 < $r2n; $r2++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r3 = 0, $r3n = (num); $r3 < $r3n; $r3++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r4 = 0, $r4n = (num); $r4 < $r4n; $r4++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r5 = 0, $r5n = (num); $r5 < $r5n; $r5++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r6 = 0, $r6n = (num); $r6 < $r6n; $r6++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r7 = 0, $r7n = (num); $r7 < $r7n; $r7++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r8 = 0, $r8n = (num); $r8 < $r8n; $r8++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r9 = 0, $r9n = (num); $r9 < $r9n; $r9++) { $F.game_load_handle_object.call(s0,buff); }
for (const s1 of $with(s0, ((16/*o_background*/)))) {
if ($t(((s1.enemiestodrawdata != "")))) { $f.ds_list_read.call(s1,s1.enemiestodraw,s1.enemiestodrawdata); }
}
num = $f.buffer_read.call(s0,buff,(5));
for (let $r10 = 0, $r10n = (num); $r10 < $r10n; $r10++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r11 = 0, $r11n = (num); $r11 < $r11n; $r11++) { $F.game_load_handle_object.call(s0,buff); }
num = $f.buffer_read.call(s0,buff,(5));
for (let $r12 = 0, $r12n = (num); $r12 < $r12n; $r12++) { $F.game_load_handle_object.call(s0,buff); }
var cdata = $f.json_parse.call(s0,$f.buffer_read.call(s0,buff,(11)));
var ckeys = $F.struct_keys.call(s0,cdata);
for (var i = 0; (i < $f.array_length.call(s0,ckeys)); (i++)) {
var key = ckeys[i];
$f.variable_instance_set.call(s0,$oi(15).id,key,$f.variable_struct_get.call(s0,cdata,key));
}
var gdata = $f.json_parse.call(s0,$f.buffer_read.call(s0,buff,(11)));
var globs = $F.struct_keys.call(s0,gdata);
for (var i = 0; (i < $f.array_length.call(s0,globs)); (i++)) {
var key = globs[i];
$f.variable_global_set.call(s0,key,$f.variable_struct_get.call(s0,gdata,key));
}
for (const s1 of $with(s0, ((15/*o_control*/)))) {
var lists = ["mypills","mybabies","possiblecurses","availablebabies","possiblebabies","mycurses","possiblecurses","possibleitemsTier1","possibleitemsTier2","myitemsTier1","myitemsTier2","myitemsActive","possibleitemsActive","randompills"];
for (var i = 0; (i < $f.array_length.call(s1,lists)); (i++)) {
var key = lists[i];
$f.ds_list_read.call(s1,$f.variable_instance_get.call(s1,s1.id,key),$f.variable_struct_get.call(s1,cdata,(key + "_data")));
}
if ($t(((($t(s1.level_started) && (!($t(arg0)))) && $t($f.variable_instance_exists.call(s1,s1.id,"musictrackpos")))))) {
if ($t((($G.bossLevel != "")))) {
var mus_boss = (228/*mus_boss1*/);
if ($t((($G.bossLevel == "o_ragdoll")))) { mus_boss = (229/*mus_boss2*/); }
if ($t((($G.bossLevel == "o_middle_horn")))) { mus_boss = (230/*mus_boss3*/); }
s1.music1 = $f.audio_play_sound.call(s1,mus_boss,1,1);
$f.audio_sound_gain.call(s1,s1.music1,($G.volumeMusic * ((1 - s1.layered))),0);
$f.audio_sound_set_track_position.call(s1,s1.music1,s1.musictrackpos);
} else {
s1.music1 = $f.audio_play_sound.call(s1,$F.get_music.call(s1,0),1,1);
$f.audio_sound_gain.call(s1,s1.music1,($G.volumeMusic * ((1 - s1.layered))),0);
$f.audio_sound_set_track_position.call(s1,s1.music1,s1.musictrackpos);
s1.music2 = $f.audio_play_sound.call(s1,$F.get_music.call(s1,1),1,1);
$f.audio_sound_gain.call(s1,s1.music2,($G.volumeMusic * $oi(15).layered),0);
$f.audio_sound_set_track_position.call(s1,s1.music2,s1.layertrackpos);
}
}
}
} catch (e) {
$F.print_color.call(s0,e.message,255);
$f.show_debug_message.call(s0,e.longMessage);
$f.show_debug_message.call(s0,e.stacktrace);
status = (2);
if ($t(((!($t(arg0)))))) {
$F.print_color.call(s0,"Aborting state load...",255);
$F.game_state_delete.call(s0);
$f.game_restart.call(s0);
$G.quickreset = true;
}
}
if ($t(((buff != (-(1)))))) { $f.buffer_delete.call(s0,buff); }
return status;
}
};
$F.game_save_handle_object = function(arg0,arg1){ const s0 = this;
{
for (const s1 of $with(s0, (arg1))) {
var dat = {};
var vars = $f.variable_instance_get_names.call(s1,s1.id);
$f.array_push.call(s1,vars,"object_index","x","y","speed","direction","gravity","friction","hspeed","vspeed","image_angle","image_alpha","image_xscale","image_yscale","image_blend","sprite_index","image_index");
for (var i = 0; (i < $f.array_length.call(s1,vars)); (i++)) {
var vname = vars[i];
if ($t(((vname == "rng")))) {
$f.variable_struct_set.call(s1,dat,"_rngstate",s1.rng.state);
} else { if ($t(((vname == "enemiestodraw")))) {

} else {
$f.variable_struct_set.call(s1,dat,vname,$f.variable_instance_get.call(s1,s1.id,vname));
} }
}
$F.buffer_write_s.call(s1,arg0,$f.json_stringify.call(s1,dat));
}
}
};
$F.game_load_handle_object = function(arg0){ const s0 = this;
{
var bdata = $f.json_parse.call(s0,$f.buffer_read.call(s0,arg0,(11)));
var binst = $F.instance_create.call(s0,bdata.x,bdata.y,bdata.object_index);
var keys = $F.struct_keys.call(s0,bdata);
for (var i = 0; (i < $f.array_length.call(s0,keys)); (i++)) {
var key = keys[i];
if ($t(((key == "_rngstate")))) {
binst.rng.state = $f.variable_struct_get.call(s0,bdata,key);
} else { if ($t(((key == "object_index")))) {

} else {
$f.variable_instance_set.call(s0,binst,key,$f.variable_struct_get.call(s0,bdata,key));
} }
}
}
};
$F.buffer_write_s = function(arg0,arg1){ const s0 = this;
{
$f.buffer_write.call(s0,arg0,(11),$f.string.call(s0,arg1));
}
};
$F.buffer_read_rs = function(arg0){ const s0 = this;
{
return $f.real.call(s0,$f.buffer_read.call(s0,arg0,(11)));
}
};
$INIT.push(function(){ const s0 = $G;
$G.firstLaunch = true;
$G.quickreset = false;
});
// gml_GlobalScript___global_object_depths.gml
$F.__global_object_depths = function(){ const s0 = this;
{
($G.__objectDepths ??= [])[0] = 0;
($G.__objectDepths ??= [])[1] = (-(1000000));
($G.__objectDepths ??= [])[2] = 1000000;
($G.__objectDepths ??= [])[3] = 1;
($G.__objectDepths ??= [])[4] = (-(999999));
($G.__objectDepths ??= [])[5] = 0;
($G.__objectDepths ??= [])[6] = 0;
($G.__objectDepths ??= [])[7] = 0;
($G.__objectDepths ??= [])[8] = 0;
($G.__objectDepths ??= [])[9] = 0;
($G.__objectDepths ??= [])[10] = 0;
($G.__objectDepths ??= [])[11] = 0;
($G.__objectDepths ??= [])[12] = 0;
($G.__objectDepths ??= [])[13] = 0;
($G.__objectDepths ??= [])[14] = 0;
($G.__objectDepths ??= [])[15] = 0;
($G.__objectDepths ??= [])[16] = 0;
($G.__objectDepths ??= [])[17] = 0;
($G.__objectDepths ??= [])[18] = 0;
($G.__objectDepths ??= [])[19] = 0;
($G.__objectDepths ??= [])[20] = 0;
($G.__objectDepths ??= [])[21] = 0;
($G.__objectDepths ??= [])[22] = 0;
($G.__objectDepths ??= [])[23] = 0;
($G.__objectDepths ??= [])[24] = 0;
($G.__objectDepths ??= [])[25] = 0;
($G.__objectDepths ??= [])[26] = 0;
($G.__objectDepths ??= [])[27] = 0;
($G.__objectDepths ??= [])[28] = 0;
($G.__objectDepths ??= [])[29] = 0;
($G.__objectDepths ??= [])[30] = 0;
($G.__objectDepths ??= [])[31] = 0;
($G.__objectDepths ??= [])[32] = 0;
($G.__objectDepths ??= [])[33] = 0;
($G.__objectDepths ??= [])[34] = 0;
($G.__objectDepths ??= [])[35] = 0;
($G.__objectDepths ??= [])[36] = 0;
($G.__objectDepths ??= [])[37] = 0;
($G.__objectDepths ??= [])[38] = 0;
($G.__objectDepths ??= [])[39] = 0;
($G.__objectDepths ??= [])[40] = 0;
($G.__objectDepths ??= [])[41] = 0;
($G.__objectDepths ??= [])[42] = 0;
($G.__objectDepths ??= [])[43] = 0;
($G.__objectDepths ??= [])[44] = 0;
($G.__objectDepths ??= [])[45] = 0;
($G.__objectDepths ??= [])[46] = 0;
($G.__objectDepths ??= [])[47] = 0;
($G.__objectDepths ??= [])[48] = 0;
($G.__objectDepths ??= [])[49] = 0;
($G.__objectDepths ??= [])[50] = 0;
($G.__objectDepths ??= [])[51] = 0;
($G.__objectDepths ??= [])[52] = 0;
($G.__objectDepths ??= [])[53] = 0;
($G.__objectDepths ??= [])[54] = 0;
($G.__objectDepths ??= [])[55] = 0;
($G.__objectDepths ??= [])[56] = 1000000;
($G.__objectDepths ??= [])[57] = 1000000;
($G.__objectDepths ??= [])[58] = 1000000;
($G.__objectDepths ??= [])[59] = 1000000;
($G.__objectDepths ??= [])[60] = 0;
($G.__objectDepths ??= [])[61] = 0;
($G.__objectDepths ??= [])[62] = 0;
($G.__objectDepths ??= [])[63] = 0;
($G.__objectDepths ??= [])[64] = 0;
($G.__objectDepths ??= [])[65] = 0;
($G.__objectDepths ??= [])[66] = 0;
($G.__objectDepths ??= [])[67] = 0;
($G.__objectDepths ??= [])[68] = 0;
($G.__objectDepths ??= [])[69] = 0;
($G.__objectDepths ??= [])[70] = 0;
($G.__objectDepths ??= [])[71] = 0;
($G.__objectDepths ??= [])[72] = 0;
($G.__objectDepths ??= [])[73] = 0;
($G.__objectDepths ??= [])[74] = 0;
($G.__objectDepths ??= [])[75] = 0;
($G.__objectDepths ??= [])[76] = 0;
($G.__objectDepths ??= [])[77] = 0;
($G.__objectDepths ??= [])[78] = 0;
($G.__objectDepths ??= [])[79] = 0;
($G.__objectDepths ??= [])[80] = 0;
($G.__objectDepths ??= [])[81] = 0;
($G.__objectDepths ??= [])[82] = 0;
($G.__objectDepths ??= [])[83] = 0;
($G.__objectDepths ??= [])[84] = 0;
($G.__objectDepths ??= [])[85] = 0;
($G.__objectDepths ??= [])[86] = 0;
($G.__objectDepths ??= [])[87] = 0;
($G.__objectDepths ??= [])[88] = (-(1000001));
($G.__objectDepths ??= [])[89] = 0;
($G.__objectDepths ??= [])[90] = 0;
($G.__objectDepths ??= [])[91] = 0;
($G.__objectDepths ??= [])[92] = 0;
($G.__objectDepths ??= [])[93] = 0;
($G.__objectDepths ??= [])[94] = 0;
($G.__objectDepths ??= [])[95] = 1000;
($G.__objectDepths ??= [])[96] = 1000;
($G.__objectDepths ??= [])[97] = (-(1000001));
($G.__objectDepths ??= [])[98] = (-(1000001));
($G.__objectDepths ??= [])[99] = 0;
($G.__objectNames ??= [])[0] = "o_overgame";
($G.__objectNames ??= [])[1] = "o_control";
($G.__objectNames ??= [])[2] = "o_background";
($G.__objectNames ??= [])[3] = "o_spot";
($G.__objectNames ??= [])[4] = "o_card";
($G.__objectNames ??= [])[5] = "o_tear";
($G.__objectNames ??= [])[6] = "tear_normal";
($G.__objectNames ??= [])[7] = "o_rocket";
($G.__objectNames ??= [])[8] = "o_baby";
($G.__objectNames ??= [])[9] = "o_baby_BBobby";
($G.__objectNames ??= [])[10] = "o_baby_LilCHAD";
($G.__objectNames ??= [])[11] = "o_baby_CubeofMeat";
($G.__objectNames ??= [])[12] = "o_baby_BobsBrain";
($G.__objectNames ??= [])[13] = "o_baby_LilLoki";
($G.__objectNames ??= [])[14] = "o_baby_HarlequinBaby";
($G.__objectNames ??= [])[15] = "o_baby_WizBaby";
($G.__objectNames ??= [])[16] = "o_baby_FreezerBaby";
($G.__objectNames ??= [])[17] = "o_baby_HallowedGround";
($G.__objectNames ??= [])[18] = "o_baby_BBF";
($G.__objectNames ??= [])[19] = "o_baby_FartingBaby";
($G.__objectNames ??= [])[20] = "o_baby_MongoBaby";
($G.__objectNames ??= [])[21] = "o_baby_LittleSteven";
($G.__objectNames ??= [])[22] = "o_baby_MultidimensionalBaby";
($G.__objectNames ??= [])[23] = "o_baby_SpiderBaby";
($G.__objectNames ??= [])[24] = "o_baby_RainbowBaby";
($G.__objectNames ??= [])[25] = "o_baby_RubberSoul";
($G.__objectNames ??= [])[26] = "o_baby_GhostBaby";
($G.__objectNames ??= [])[27] = "o_baby_SpikeBaby";
($G.__objectNames ??= [])[28] = "o_baby_MysteryEgg";
($G.__objectNames ??= [])[29] = "o_baby_DemonBaby";
($G.__objectNames ??= [])[30] = "o_baby_ToothNail";
($G.__objectNames ??= [])[31] = "o_baby_AcidBaby";
($G.__objectNames ??= [])[32] = "o_baby_Abel";
($G.__objectNames ??= [])[33] = "o_baby_DryBaby";
($G.__objectNames ??= [])[34] = "o_baby_Deserter";
($G.__objectNames ??= [])[35] = "o_baby_CrispyBaby";
($G.__objectNames ??= [])[36] = "o_baby_PaschalCandle";
($G.__objectNames ??= [])[37] = "o_baby_Pegasus";
($G.__objectNames ??= [])[38] = "o_baby_Snowball";
($G.__objectNames ??= [])[39] = "o_baby_LostSoul";
($G.__objectNames ??= [])[40] = "o_baby_DoubleBaby";
($G.__objectNames ??= [])[41] = "o_baby_Fistuloid";
($G.__objectNames ??= [])[42] = "o_baby_JuicySack";
($G.__objectNames ??= [])[43] = "o_baby_PsychicBaby";
($G.__objectNames ??= [])[44] = "o_baby_Peeping";
($G.__objectNames ??= [])[45] = "o_baby_Imp";
($G.__objectNames ??= [])[46] = "o_baby_FiendBaby";
($G.__objectNames ??= [])[47] = "o_baby_Parasitoid";
($G.__objectNames ??= [])[48] = "o_baby_BrainWorm";
($G.__objectNames ??= [])[49] = "o_baby_BallofBandages";
($G.__objectNames ??= [])[50] = "o_baby_Pluto";
($G.__objectNames ??= [])[51] = "o_tile";
($G.__objectNames ??= [])[52] = "o_poop";
($G.__objectNames ??= [])[53] = "o_sorbet";
($G.__objectNames ??= [])[54] = "o_iceberg";
($G.__objectNames ??= [])[55] = "o_unusualFloor";
($G.__objectNames ??= [])[56] = "o_rail";
($G.__objectNames ??= [])[57] = "o_spike";
($G.__objectNames ??= [])[58] = "o_ladder";
($G.__objectNames ??= [])[59] = "o_teleport";
($G.__objectNames ??= [])[60] = "o_pickup";
($G.__objectNames ??= [])[61] = "o_pickup_heart";
($G.__objectNames ??= [])[62] = "o_pickup_penny";
($G.__objectNames ??= [])[63] = "o_pickup_pill";
($G.__objectNames ??= [])[64] = "o_pickup_card";
($G.__objectNames ??= [])[65] = "o_enemy";
($G.__objectNames ??= [])[66] = "o_gaper";
($G.__objectNames ??= [])[67] = "o_fly";
($G.__objectNames ??= [])[68] = "o_fatty";
($G.__objectNames ??= [])[69] = "o_plum";
($G.__objectNames ??= [])[70] = "o_trite";
($G.__objectNames ??= [])[71] = "o_biter";
($G.__objectNames ??= [])[72] = "o_hardhead";
($G.__objectNames ??= [])[73] = "o_gurgle";
($G.__objectNames ??= [])[74] = "o_arc_shot";
($G.__objectNames ??= [])[75] = "o_mulliboom";
($G.__objectNames ??= [])[76] = "o_squirt";
($G.__objectNames ??= [])[77] = "o_stoner";
($G.__objectNames ??= [])[78] = "o_null";
($G.__objectNames ??= [])[79] = "o_freezer";
($G.__objectNames ??= [])[80] = "o_hardy";
($G.__objectNames ??= [])[81] = "o_whale";
($G.__objectNames ??= [])[82] = "o_mega_plum";
($G.__objectNames ??= [])[83] = "o_moms_hand";
($G.__objectNames ??= [])[84] = "o_ragdoll";
($G.__objectNames ??= [])[85] = "o_ragdoll_deathskull";
($G.__objectNames ??= [])[86] = "o_mrShy";
($G.__objectNames ??= [])[87] = "o_middle_horn";
($G.__objectNames ??= [])[88] = "o_reward";
($G.__objectNames ??= [])[89] = "explosion";
($G.__objectNames ??= [])[90] = "lostSoul_died";
($G.__objectNames ??= [])[91] = "flame_spawner";
($G.__objectNames ??= [])[92] = "prop_spawner";
($G.__objectNames ??= [])[93] = "o_charger";
($G.__objectNames ??= [])[94] = "o_chubber";
($G.__objectNames ??= [])[95] = "blood";
($G.__objectNames ??= [])[96] = "web";
($G.__objectNames ??= [])[97] = "o_message";
($G.__objectNames ??= [])[98] = "achievement";
($G.__objectNames ??= [])[99] = "o_shapeshifter_control";
var len = $f.array_length_1d.call(s0,$G.__objectDepths);
$G.__objectID2Depth = [];
for (var i = 0; (i < len); (i++)) {
var objID = $f.asset_get_index.call(s0,$G.__objectNames[i]);
if ($t(((objID >= 0)))) { ($G.__objectID2Depth ??= [])[objID] = $G.__objectDepths[i]; }
}
}
};
// gml_GlobalScript___init_action.gml
$F.__init_action = function(){ const s0 = this;
{
$G.__part_syst = (-(1));
$G.__part_emit = [];
$G.__argument_relative = false;
$G.__part_type = [];
for (var i = 0; (i <= 15); (i++)) {
($G.__part_type ??= [])[i] = (-(1));
($G.__part_emit ??= [])[i] = (-(1));
}
}
};
// gml_GlobalScript___init_background.gml
$F.__init_background = function(){ const s0 = this;
{

}
};
// gml_GlobalScript___init_d3d.gml
$F.__init_d3d = function(){ const s0 = this;
{
$G.__d3d = false;
$G.__d3dDepth = 0;
$G.__d3dCamera = $f.camera_create.call(s0);
$G.__d3dPrimKind = (-(1));
$G.__d3dPrimTex = (-(1));
$G.__d3dPrimBuffer = $f.vertex_create_buffer.call(s0);
$f.vertex_format_begin.call(s0);
$f.vertex_format_add_position_3d.call(s0);
$f.vertex_format_add_normal.call(s0);
$f.vertex_format_add_colour.call(s0);
$f.vertex_format_add_texcoord.call(s0);
$G.__d3dPrimVF = $f.vertex_format_end.call(s0);
$G.__d3dDeprecatedMessage = [false];
}
};
// gml_GlobalScript___init_global.gml
$F.__init_global = function(){ const s0 = this;
{
$f.layer_force_draw_depth.call(s0,true,0);
$f.draw_set_colour.call(s0,(0));
}
};
// gml_GlobalScript___init_view.gml
$F.__init_view = function(){ const s0 = this;
{

}
};
$F.room_set_view = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7,arg8,arg9,arg10,arg11,arg12,arg13,arg14,arg15){ const s0 = this;
{
var __ind = arg0;
var __vind = arg1;
var __vis = arg2;
var __xview = arg3;
var __yview = arg4;
var __wview = arg5;
var __hview = arg6;
var __xport = arg7;
var __yport = arg8;
var __wport = arg9;
var __hport = arg10;
var __hborder = arg11;
var __vborder = arg12;
var __hspeed = arg13;
var __vspeed = arg14;
var __obj = arg15;
if ($t(((!($t($f.room_exists.call(s0,__ind))))))) {
$f.show_debug_message.call(s0,(("room_set_view: room " + $f.string.call(s0,__ind)) + " does not exist"));
return (-(1));
}
if ($t((((__vind < 0) || (__vind > 7))))) {
$f.show_debug_message.call(s0,"room_set_view: view index out of range");
return (-(1));
}
var __newcam = $f.camera_create_view.call(s0,__xview,__yview,__wview,__hview,0,__obj,__hspeed,__vspeed,__hborder,__vborder);
var __currcam = $f.room_get_camera.call(s0,__ind,__vind);
if ($t(((__currcam != (-(1)))))) { $f.camera_destroy.call(s0,__currcam); }
$f.room_set_camera.call(s0,__ind,__vind,__newcam);
$f.room_set_viewport.call(s0,__ind,__vind,__vis,__xport,__yport,__wport,__hport);
return (-(1));
}
};
// gml_GlobalScript___view_get.gml
$F.__view_get = function(arg0,arg1){ const s0 = this;
{
var __prop = arg0;
var __index = arg1;
var __res = (-(1));
switch ((__prop)) {
case (0): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_x.call(s0,__cam);
break;
}
case (1): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_y.call(s0,__cam);
break;
}
case (2): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_width.call(s0,__cam);
break;
}
case (3): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_height.call(s0,__cam);
break;
}
case (4): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_angle.call(s0,__cam);
break;
}
case (5): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_border_x.call(s0,__cam);
break;
}
case (6): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_border_y.call(s0,__cam);
break;
}
case (7): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_speed_x.call(s0,__cam);
break;
}
case (8): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_speed_y.call(s0,__cam);
break;
}
case (9): {
var __cam = $f.view_get_camera.call(s0,__index);
__res = $f.camera_get_view_target.call(s0,__cam);
break;
}
case (10): {
__res = $f.view_get_visible.call(s0,__index);
break;
}
case (11): {
__res = $f.view_get_xport.call(s0,__index);
break;
}
case (12): {
__res = $f.view_get_yport.call(s0,__index);
break;
}
case (13): {
__res = $f.view_get_wport.call(s0,__index);
break;
}
case (14): {
__res = $f.view_get_hport.call(s0,__index);
break;
}
case (15): {
__res = $f.view_get_camera.call(s0,__index);
break;
}
case (16): {
__res = $f.view_get_surface_id.call(s0,__index);
break;
}
default: {
break;
}
}
return __res;
}
};
// gml_GlobalScript___view_set.gml
$F.__view_set = function(arg0,arg1,arg2){ const s0 = this;
{
var __prop = arg0;
var __index = arg1;
var __val = arg2;
$F.__view_set_internal.call(s0,__prop,__index,__val);
var __res = $F.__view_get.call(s0,__prop,__index);
return __res;
}
};
// gml_GlobalScript___view_set_internal.gml
$F.__view_set_internal = function(arg0,arg1,arg2){ const s0 = this;
{
var __prop = arg0;
var __index = arg1;
var __val = arg2;
switch ((__prop)) {
case (0): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_pos.call(s0,__cam,__val,$f.camera_get_view_y.call(s0,__cam));
break;
}
case (1): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_pos.call(s0,__cam,$f.camera_get_view_x.call(s0,__cam),__val);
break;
}
case (2): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_size.call(s0,__cam,__val,$f.camera_get_view_height.call(s0,__cam));
break;
}
case (3): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_size.call(s0,__cam,$f.camera_get_view_width.call(s0,__cam),__val);
break;
}
case (4): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_angle.call(s0,__cam,__val);
break;
}
case (5): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_border.call(s0,__cam,__val,$f.camera_get_view_border_y.call(s0,__cam));
break;
}
case (6): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_border.call(s0,__cam,$f.camera_get_view_border_x.call(s0,__cam),__val);
break;
}
case (7): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_speed.call(s0,__cam,__val,$f.camera_get_view_speed_y.call(s0,__cam));
break;
}
case (8): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_speed.call(s0,__cam,$f.camera_get_view_speed_x.call(s0,__cam),__val);
break;
}
case (9): {
var __cam = $f.view_get_camera.call(s0,__index);
$f.camera_set_view_target.call(s0,__cam,__val);
break;
}
case (10): {
s0.__res = $f.view_set_visible.call(s0,__index,__val);
break;
}
case (11): {
s0.__res = $f.view_set_xport.call(s0,__index,__val);
break;
}
case (12): {
s0.__res = $f.view_set_yport.call(s0,__index,__val);
break;
}
case (13): {
s0.__res = $f.view_set_wport.call(s0,__index,__val);
break;
}
case (14): {
s0.__res = $f.view_set_hport.call(s0,__index,__val);
break;
}
case (15): {
s0.__res = $f.view_set_camera.call(s0,__index,__val);
break;
}
case (16): {
s0.__res = $f.view_set_surface_id.call(s0,__index,__val);
break;
}
default: {
break;
}
}
return 0;
}
};
// gml_GlobalScript_action_kill_object.gml
$F.action_kill_object = function(){ const s0 = this;
{
$f.instance_destroy.call(s0);
}
};
// gml_GlobalScript_angle_rotate.gml
$F.angle_rotate = function(arg0,arg1,arg2){ const s0 = this;
{
var diff = $F.cycle.call(s0,(arg1 - arg0),(-(180)),180);
if ($t(((diff < (-(arg2)))))) { return (arg0 - arg2); }
if ($t(((diff > arg2)))) { return (arg0 + arg2); }
return arg1;
}
};
// gml_GlobalScript_baby_extinguish.gml
$F.baby_extinguish = function(){ const s0 = this;
{
if ($t((((((s0.shadowDefense == 0) && $t((((s0.type == 28) || (s0.type == 29))))) && (!($t(s0.extinguished)))) && (s0.strong == 1))))) {
$F.s_play.call(s0,$f.choose.call(s0,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.66,1);
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.boop = 2;
s0.extinguished = true;
}
}
};
// gml_GlobalScript_baby_freeze.gml
$F.baby_freeze = function(arg0,arg1){ const s0 = this;
{
$F.hit_baby.call(s0,0,arg0);
s0.hittimerfrozen = 2;
s0.frozen += arg1;
if ($t(((s0.frozen >= 180)))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (185/*poof_hallowed_ground*/);
s0.a.image_speed = $F.gn.call(s0,0.66);
s0.a.image_alpha = 0.8;
s0.fr = $F.instance_create.call(s0,s0.x,(s0.y - 7),(70/*o_iceberg*/));
s0.fr.actualX = s0.actualX;
s0.fr.actualY = (s0.actualY - 7);
s0.fr.trappedbaby = s0.type;
s0.fr.trappedbabyhp = s0.hp;
s0.fr.trappedbabystrong = s0.strong;
s0.fr.trappedbabyexcited = s0.excited;
s0.fr.trappedbabyxscale = s0.image_xscale;
s0.fr.trappedbabysmart = s0.smartByBook;
s0.fr.trappedbabyshoottype = s0.shoottype;
if ($t((((((((s0.type == 4) || (s0.type == 21)) || (s0.type == 23)) || (s0.type == 29)) || (s0.type == 35)) || (s0.type == 42))))) {
s0.fr.trappedbabyspriteindex = s0.sprite_index;
s0.fr.trappedbabyimageindex = s0.image_index;
}
if ($t(((s0.type == 23)))) { s0.fr.trappedbabystage = s0.stage; }
if ($t((s0.minecart))) {
s0.fr.minecart = true;
s0.fr.bottomRail = (s0.bottomRail - 7);
s0.fr.topRail = (s0.topRail - 7);
}
$f.instance_destroy.call(s0);
}
}
};
// gml_GlobalScript_boost.gml
$F.boost = function(arg0){ const s0 = this;
{
return ((((s0.excited * arg0) * 0.75)) + (((s0.boostedbyhallowedground * arg0) * 1.5)));
}
};
// gml_GlobalScript_c_p.gml
$F.c_p = function(arg0,arg1){ const s0 = this;
{
return $f.collision_point.call(s0,arg0,arg1,(17/*o_spot*/),false,true);
}
};
// gml_GlobalScript_challengeRules.gml
$F.challengeRules = function(){ const s0 = this;
{
if ($t((($G.challengeType == 1)))) {
$G.level = 2;
$G.gSpeedSmooth = 1.5;
$G.gSpeed = 1.5;
$G.noCoins = true;
$G.noChargers = true;
$G.noChampions = true;
}
if ($t((($G.challengeType == 2)))) {
$G.level = 4;
$G.noChargers = true;
$G.noHearts = true;
$G.noCoins = true;
$G.noChampions = true;
$G.noProps = true;
$G.noSpecialPoop = true;
$G.noSpots = true;
$G.noShovel = true;
$G.fastStart = true;
$G.onePerWave = true;
$f.ds_list_clear.call(s0,$oi(15).mybabies);
}
if ($t((($G.challengeType == 3)))) {
$G.level = 8;
$G.noChargers = true;
$G.noCoins = true;
$G.noChampions = true;
$f.ds_list_clear.call(s0,$oi(15).mybabies);
$f.ds_list_add.call(s0,$oi(15).mybabies,2);
$f.ds_list_add.call(s0,$oi(15).mybabies,3);
$f.ds_list_add.call(s0,$oi(15).myitemsActive,1013);
$G.currentActive = 1013;
}
if ($t((($G.challengeType == 4)))) {
$G.level = 3;
$G.noChargers = true;
$G.disposableCards = false;
$G.fallingresource = "";
$f.ds_list_clear.call(s0,$oi(15).mybabies);
$f.ds_list_add.call(s0,$oi(15).mybabies,10000);
$f.ds_list_add.call(s0,$oi(15).mybabies,10002);
$f.ds_list_add.call(s0,$oi(15).mybabies,10005);
$f.ds_list_add.call(s0,$oi(15).mybabies,10008);
}
if ($t((($G.challengeType == 5)))) {
$G.level = 2;
$G.noChargers = true;
$G.noCoins = true;
$G.noChampions = true;
$f.ds_list_clear.call(s0,$oi(15).mybabies);
$f.ds_list_add.call(s0,$oi(15).mybabies,6);
$f.ds_list_add.call(s0,$oi(15).mybabies,8);
$f.ds_list_add.call(s0,$oi(15).mybabies,4);
}
if ($t((($G.challengeType == 6)))) {
$G.level = 5;
$G.noChargers = true;
$G.noCoins = true;
$G.noChampions = true;
$G.noShovel = true;
$G.fastStart = true;
$G.onePerWave = true;
}
}
};
// gml_GlobalScript_charmed_enemies.gml
$F.charmed_enemies = function(arg0,arg1){ const s0 = this;
{
var enemyCount = 0;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((((s1.charmed == arg0) && $t(((((arg1 == 0) || $t((((arg1 == (-(1))) && (s1.x < $oi(15).levelBorder))))) || $t((((arg1 == 1) && (s1.x > $oi(15).levelBorder)))))))) && (!($t(s1.boss))))))) { (enemyCount++); }
}
return enemyCount;
}
};
// gml_GlobalScript_checkAchievement.gml
$F.checkAchievement = function(arg0,arg1,arg2){ const s0 = this;
{
if ($t((((($t(((($t((((arguments[0] < 1000) && (!($t($oi(14).unlockedbaby[arguments[0]])))))) || $t(((((arguments[0] >= 1000) && (arguments[0] < 10000)) && (!($t($oi(14).unlockedItem1[(arguments[0] - 1000)]))))))) || $t((((arguments[0] >= 10000) && (!($t($oi(14).unlockedItem2[(arguments[0] - 10000)]))))))))) && $t(arguments[1])) && (!($t($oi(15).checkingAchievement)))) && $t((($t(arguments[2]) || $t(((($G.challengeType == 0) && (!($t(arguments[2]))))))))))))) {
var a = 0;
switch ((arguments[0])) {
case 21: {
a = 0;
break;
}
case 23: {
a = 1;
break;
}
case 24: {
a = 2;
break;
}
case 31: {
a = 3;
break;
}
case 26: {
a = 4;
break;
}
case 1016: {
a = 5;
break;
}
case 45: {
a = 6;
break;
}
case 46: {
a = 7;
break;
}
case 27: {
a = 8;
break;
}
case 33: {
a = 9;
break;
}
case 37: {
a = 10;
break;
}
case 1017: {
a = 11;
break;
}
case 34: {
a = 12;
break;
}
case 10008: {
a = 13;
break;
}
case 35: {
a = 14;
break;
}
case 29: {
a = 15;
break;
}
case 36: {
a = 16;
break;
}
case 40: {
a = 17;
break;
}
case 41: {
a = 18;
break;
}
case 42: {
a = 19;
break;
}
case 39: {
a = 20;
break;
}
}
$F.s_play.call(s0,(217/*s_achievement*/),1,1);
$oi(15).checkingAchievement = true;
for (const s1 of $with(s0, ((114/*achievement*/)))) { $f.instance_destroy.call(s1); }
s0.ach = $F.instance_create.call(s0,($B.room_width / 2),60,(114/*achievement*/));
s0.ach.type = a;
if ($t(((arguments[0] < 1000)))) { ($oi(14).unlockedbaby ??= [])[arguments[0]] = $F.save_data.call(s0,("unlockedbaby" + $f.string.call(s0,arguments[0])),true); }
if ($t((((arguments[0] >= 1000) && (arguments[0] < 10000))))) {
($oi(14).unlockedItem1 ??= [])[(arguments[0] - 1000)] = $F.save_data.call(s0,("unlockedItem1_" + $f.string.call(s0,(arguments[0] - 1000))),true);
s0.ach.back = 1;
}
if ($t(((arguments[0] >= 10000)))) {
($oi(14).unlockedItem2 ??= [])[(arguments[0] - 10000)] = $F.save_data.call(s0,("unlockedItem2_" + $f.string.call(s0,(arguments[0] - 10000))),true);
s0.ach.back = 1;
}
}
}
};
// gml_GlobalScript_checkAchievementNumber.gml
$F.checkAchievementNumber = function(arg0){ const s0 = this;
{
var a;
switch ((arg0)) {
case 0: {
a = 21;
break;
}
case 1: {
a = 23;
break;
}
case 2: {
a = 24;
break;
}
case 3: {
a = 31;
break;
}
case 4: {
a = 26;
break;
}
case 5: {
a = 1016;
break;
}
case 6: {
a = 45;
break;
}
case 7: {
a = 46;
break;
}
case 8: {
a = 27;
break;
}
case 9: {
a = 33;
break;
}
case 10: {
a = 37;
break;
}
case 11: {
a = 1017;
break;
}
case 12: {
a = 34;
break;
}
case 13: {
a = 10008;
break;
}
case 14: {
a = 35;
break;
}
case 15: {
a = 29;
break;
}
case 16: {
a = 36;
break;
}
case 17: {
a = 40;
break;
}
case 18: {
a = 41;
break;
}
case 19: {
a = 42;
break;
}
case 20: {
a = 39;
break;
}
}
return a;
}
};
// gml_GlobalScript_check_curse.gml
$F.check_curse = function(arg0){ const s0 = this;
{
return ($f.ds_list_find_index.call(s0,$oi(15).mycurses,arg0) != (-(1)));
}
};
$F.curse_add = function(arg0,arg1 = false){ const s0 = this;
{
if ($t(((!($t($f.is_real.call(s0,arg0))))))) { return; }
for (const s1 of $with(s0, ((15/*o_control*/)))) {
var i = $f.ds_list_find_index.call(s1,s1.possiblecurses,arg0);
$f.ds_list_add.call(s1,s1.mycurses,arg0);
if ($t((((i != (-(1))) && $t(arg1))))) { $f.ds_list_delete.call(s1,s1.possiblecurses,i); }
}
}
};
$F.curse_decide = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((15/*o_control*/)))) {
if ($t(((!($t($f.ds_list_size.call(s1,s1.possiblecurses))))))) { return; }
$f.ds_list_shuffle.call(s1,s1.possiblecurses);
return $f.ds_list_find_value.call(s1,s1.possiblecurses,0);
}
}
};
// gml_GlobalScript_check_for_enemy.gml
$F.check_for_enemy = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7,arg8){ const s0 = this;
{
var nearesttarget = (-(4));
nearesttarget = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,(81/*o_enemy*/),arg6,true,arg7,arg8);
if ($t(((nearesttarget == (-(4)))))) { nearesttarget = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,(67/*o_tile*/),arg6,true,arg7,arg8); }
return nearesttarget;
}
};
// gml_GlobalScript_check_for_enemy_line.gml
$F.check_for_enemy_line = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7,arg8){ const s0 = this;
{
var nearesttarget = (-(4));
nearesttarget = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,(81/*o_enemy*/),arg6,false,arg7,arg8);
if ($t(((nearesttarget == (-(4)))))) { nearesttarget = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,(67/*o_tile*/),arg6,false,arg7,arg8); }
return nearesttarget;
}
};
// gml_GlobalScript_check_item.gml
$F.check_item = function(arg0,arg1){ const s0 = this;
{
var hasItem;
if ($t((arg0))) { hasItem = ($f.ds_list_find_index.call(s0,$oi(15).myitemsTier2,arg1) != (-(1))); } else { hasItem = ($f.ds_list_find_index.call(s0,$oi(15).myitemsTier1,arg1) != (-(1))); }
return hasItem;
}
};
// gml_GlobalScript_check_item_special.gml
$F.check_item_special = function(arg0,arg1){ const s0 = this;
{
switch ((arg0)) {
case (-(1)): {
if ($t(((arg1 == (0))))) { ($G.chargerToken++); } else { if ($t(((arg1 == (1))))) { ($G.blackCandle++); } }
break;
}
case 1: {
if ($t(((arg1 == (3))))) {
for (var i = 0; (i < $G.ingamePills); (i++)) { ($oi(15).revealedpill ??= [])[i] = true; }
}
break;
}
case 0: {
if ($t(((arg1 == (4))))) {
$G.item_edensblessing = $F.save_data.call(s0,"edensblessing",1);
} else { if ($t(((arg1 == (13))))) {
if ($t((($f.ds_list_size.call(s0,$oi(15).possiblebabies) >= 1)))) {
$G.babyInTheMysteryGift = $f.ds_list_find_value.call(s0,$oi(15).possiblebabies,0);
$f.ds_list_delete.call(s0,$oi(15).possiblebabies,0);
} else {
$G.babyInTheMysteryGift = 38;
}
$f.ds_list_add.call(s0,$oi(15).availablebabies,999);
} }
break;
}
}
}
};
// gml_GlobalScript_check_pushed.gml
$F.check_pushed = function(arg0){ const s0 = this;
{
if ($t(((s0.pushed > 0)))) {
s0.pushed += ((((0 - s0.pushed)) * 0.25));
s0.speed = (s0.pushed * 15);
if ($t((s0.boss))) { s0.direction = 0; } else { s0.direction = s0.pusheddir; }
if ($t((arg0))) { s0.image_speed = 0; }
if ($t(((!($t(s0.boss)))))) {
if ($t((((s0.object_index != (97/*o_whale*/)) && (s0.object_index != (95/*o_freezer*/)))))) { s0.eatingtimer = 0; }
if ($t(((s0.object_index != (95/*o_freezer*/))))) { s0.target = (-(4)); }
s0.actualY = $f.floor.call(s0,(s0.y / 45));
s0.outOfTouch = 1;
}
if ($t(((s0.object_index == (92/*o_squirt*/))))) {
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
s0.attacking = false;
s0.squirttimer = $f.random_range.call(s0,(-(25)),10);
s0.headsound = 0;
}
}
}
};
// gml_GlobalScript_clear_room.gml
$F.clear_room = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((23/*o_baby*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((19/*o_tear*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((76/*o_pickup*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((18/*o_card*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((81/*o_enemy*/)))) { $f.instance_destroy.call(s1,s1.id,0); }
for (const s1 of $with(s0, ((109/*o_charger*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((17/*o_spot*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((67/*o_tile*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((111/*blood*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((71/*o_unusualFloor*/)))) { $f.instance_destroy.call(s1); }
for (const s1 of $with(s0, ((108/*prop_spawner*/)))) { $f.instance_destroy.call(s1); }
}
};
// gml_GlobalScript_clear_spot.gml
$F.clear_spot = function(arg0,arg1,arg2){ const s0 = this;
{
var sp = $F.instance_create.call(s0,(s0.x + arg0),(s0.y + arg1),(17/*o_spot*/));
sp.actualX = (s0.actualX + arg0);
sp.actualY = (s0.actualY + arg1);
if ($t((s0.minecart))) {
sp.minecart = true;
sp.bottomRail = (s0.bottomRail + arg1);
sp.topRail = (s0.topRail + arg1);
if ($t(((arg2 == 1)))) {
s0.touchedByMouse = false;
s0.minecart = false;
}
}
return sp;
}
};
// gml_GlobalScript_cycle.gml
$F.cycle = function(arg0,arg1,arg2){ const s0 = this;
{
var delta = (arg2 - arg1);
var result = (((arg0 - arg1)) % delta);
if ($t(((result < 0)))) { result += delta; }
return (result + arg1);
}
};
// gml_GlobalScript_d3d_set_fog.gml
$F.d3d_set_fog = function(arg0,arg1,arg2,arg3){ const s0 = this;
{
$f.gpu_set_fog.call(s0,arg0,arg1,arg2,arg3);
}
};
// gml_GlobalScript_drawAchievement.gml
$F.drawAchievement = function(arg0,arg1){ const s0 = this;
{
var image = (17/*ui_achievement*/);
var checkedAch = $F.checkAchievementNumber.call(s0,arg0);
var xx = ($B.room_width / 2);
var yy = arg1;
var texter = $F.loc.call(s0,("achievementDetails" + $f.string.call(s0,arg0)));
if ($t(((checkedAch < 1000)))) {
if ($t((s0.unlockedbaby[checkedAch]))) {
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),0,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,image,arg0,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
if ($t(((((($G.cursorx > ((xx - 150))) && ($G.cursorx < ((xx + 150)))) && ($G.cursory > ((yy - 42)))) && ($G.cursory < ((yy + 42))))))) { $F.text.call(s0,($B.room_width / 2),($B.room_height - 13),$f.string_replace.call(s0,$f.string.call(s0,texter),"#"," "),8421504,1); }
} else {
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),2,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
$F.text.call(s0,xx,yy,$F.loc.call(s0,("achievementDetails" + $f.string.call(s0,arg0))),16777215,1);
}
}
if ($t((((checkedAch >= 1000) && (checkedAch < 10000))))) {
if ($t((s0.unlockedItem1[(checkedAch - 1000)]))) {
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),1,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,image,arg0,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
if ($t(((((($G.cursorx > ((xx - 150))) && ($G.cursorx < ((xx + 150)))) && ($G.cursory > ((yy - 42)))) && ($G.cursory < ((yy + 42))))))) { $F.text.call(s0,($B.room_width / 2),($B.room_height - 13),$f.string_replace.call(s0,$f.string.call(s0,texter),"#"," "),8421504,1); }
} else {
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),2,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
$F.text.call(s0,xx,yy,texter,16777215,1);
}
}
if ($t(((checkedAch >= 10000)))) {
if ($t((s0.unlockedItem2[(checkedAch - 10000)]))) {
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),1,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,image,arg0,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
if ($t(((((($G.cursorx > ((xx - 150))) && ($G.cursorx < ((xx + 150)))) && ($G.cursory > ((yy - 42)))) && ($G.cursory < ((yy + 42))))))) { $F.text.call(s0,($B.room_width / 2),($B.room_height - 13),$f.string_replace.call(s0,$f.string.call(s0,texter),"#"," "),8421504,1); }
} else {
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),2,xx,yy,(1 + ((s0.achBoop * 0.5))),(1 - s0.achBoop),0,s0.image_blend,1);
$F.text.call(s0,xx,yy,texter,16777215,1);
}
}
}
};
// gml_GlobalScript_drawStatues.gml
$F.drawStatues = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6){ const s0 = this;
{
var dist = 0;
if ($t((($f.point_distance.call(s0,$G.cursorx,$G.cursory,arg1,arg2) <= 160)))) { dist = (1 - (($f.point_distance.call(s0,$G.cursorx,$G.cursory,arg1,arg2) / 160))); }
if ($t((arg6))) {
$f.draw_sprite_ext.call(s0,(34/*ui_biglight*/),1,arg1,(-(15)),arg3,arg4,0,(65535),(0.5 + ((dist * 0.5))));
$f.draw_sprite_ext.call(s0,(34/*ui_biglight*/),0,arg1,(-(15)),arg3,arg4,0,(65535),(0.225 * ((0.5 + ((dist * 0.5))))));
} else {
$f.draw_sprite_ext.call(s0,(38/*ui_corona*/),0,arg1,(arg2 - 18),0.3,0.3,(0 + s0.rot3),(65535),(0.33 + ((dist * 0.33))));
}
$f.draw_sprite_ext.call(s0,(42/*ui_statues*/),arg0,arg1,arg2,1,1,0,s0.image_blend,(0.95 + ((dist * 0.05))));
if ($t(((((($G.cursorx > ((arg1 - 36))) && ($G.cursorx < ((arg1 + 36)))) && ($G.cursory > ((arg2 - 50)))) && ($G.cursory < ((arg2 + 6))))))) { $F.text.call(s0,($B.room_width / 2),($B.room_height - 13),arg5,8421504,1); }
}
};
// gml_GlobalScript_draw_baby.gml
$F.draw_baby = function(arg0,arg1,arg2,arg3,arg4){ const s0 = this;
{
var sh = 0;
if ($t(((s0.shoveled_offset > 0)))) { sh = s0.shoveled_offset; } else { sh = 0; }
var pillshake = 0;
if ($t((((s0.pilled > 0) && $t(s0.badpilled))))) {
if ($t(((((s0.pilled % 4)) == 0)))) { pillshake = (s0.pilled * 0.025); } else { pillshake = (s0.pilled * (-(0.025))); }
}
$f.draw_sprite_ext.call(s0,arguments[0],arguments[1],((arguments[2] + sh) + pillshake),(arguments[3] + s0.f),(((s0.image_xscale + (((s0.boop * 0.2) * s0.image_xscale)))) * s0.scale),(((s0.image_yscale - ((s0.boop * 0.066)))) * s0.scale),s0.image_angle,s0.image_blend,arguments[4]);
}
};
// gml_GlobalScript_draw_babyPacked.gml
$F.draw_babyPacked = function(arg0,arg1,arg2,arg3,arg4,arg5 = 1){ const s0 = this;
{
var boxedImage = (((arg2 * 3)) - 6);
if ($t((($t($G.babyPackedExtinguished) && $t(arg3))))) { boxedImage = (((arg2 * 3)) - 5); }
if ($t(((($t((((arg2 == 27) || (arg2 == 28)))) && ($G.babyPackedStrong == 2)) && $t(arg3))))) { $f.draw_sprite_ext.call(s0,(68/*s_baby_alt_blue*/),(boxedImage - 75),arg0,(arg1 + 10),(arg5 * 0.66),(arg5 * 0.66),0,s0.image_blend,arg4); } else { $f.draw_sprite_ext.call(s0,(66/*s_baby_alt*/),boxedImage,arg0,(arg1 + 10),(arg5 * 0.66),(arg5 * 0.66),0,s0.image_blend,arg4); }
if ($t(((((arg2 == 29) && (!($t($G.babyPackedExtinguished)))) && $t(arg3))))) {
var fImage = (143/*tear_fiery*/);
if ($t((($G.babyPackedStrong == 2)))) { fImage = (144/*tear_fiery_strong*/); }
$f.draw_sprite_ext.call(s0,fImage,$oi(15).image_index,(arg0 + 1.25),(arg1 - 4),(arg5 * 0.425),(arg5 * 0.425),(s0.image_angle - 90),s0.image_blend,arg4);
}
}
};
// gml_GlobalScript_draw_baby_post.gml
$F.draw_baby_post = function(){ const s0 = this;
{
if ($t((s0.minecart))) { $f.draw_sprite_ext.call(s0,(308/*s_minecart*/),2,(s0.x - 22),(s0.y - 40),1,1,s0.image_angle,s0.image_blend,1); }
if ($t(((s0.frozen > 0)))) {
$f.draw_sprite_ext.call(s0,(306/*s_iceberg*/),(5 - $f.ceil.call(s0,(s0.frozen / 60))),s0.x,(s0.y - 4),1,1,s0.image_angle,s0.image_blend,(s0.frozen / 60));
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,200,255),0,0);
$f.draw_sprite_ext.call(s0,(306/*s_iceberg*/),(5 - $f.ceil.call(s0,(s0.frozen / 60))),s0.x,(s0.y - 4),1,1,s0.image_angle,s0.image_blend,s0.hittimerfrozen);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t((s0.somethingWrong))) { $f.draw_sprite_ext.call(s0,(130/*somethingWronge*/),$oi(15).image_index,s0.x,s0.y,1,1,s0.image_angle,s0.image_blend,1); }
if ($t(((s0.shadowDefense > 0)))) {
var scal = ((((((1 + ((0.01 * s0.f2))) + ((s0.shadowGlow * 0.05)))) * 0.75)) + ((((s0.shadowDefense / 400)) * 0.25)));
$f.draw_sprite_ext.call(s0,(129/*baby_shield*/),0,s0.x,(s0.y - 18),(scal - ((s0.shadowGlow * 0.033))),(scal + ((s0.shadowGlow * 0.033))),0,(16777215),(s0.shadowDefense / 400));
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,255,255,255),0,0);
$f.draw_sprite_ext.call(s0,(129/*baby_shield*/),0,s0.x,(s0.y - 18),(scal - ((s0.shadowGlow * 0.033))),(scal + ((s0.shadowGlow * 0.033))),0,(16777215),(0.5 + ((0.5 * s0.shadowGlow))));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((((((s0.hp > 0) && (s0.hp < s0.maxhp)) && $t($F.check_item.call(s0,0,7))) && $t(s0.canbeseen)) && (s0.maxhp != 1))))) {
$f.draw_sprite_ext.call(s0,(67/*baby_hp_bar*/),0,(s0.x - 9),(s0.y - 46),1,1,0,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,(67/*baby_hp_bar*/),1,(s0.x - 9),(s0.y - 46),(s0.hp / s0.maxhp),1,0,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,(67/*baby_hp_bar*/),2,(s0.x - 9),(s0.y - 46),(s0.hp / s0.maxhp),1,0,s0.image_blend,(s0.hp / s0.maxhp));
if ($t(((s0.shadowDefense > 0)))) { $f.draw_sprite_ext.call(s0,(67/*baby_hp_bar*/),3,(s0.x - 9),(s0.y - 46),(s0.shadowDefense / 400),1,0,s0.image_blend,1); }
$f.draw_sprite_ext.call(s0,(67/*baby_hp_bar*/),4,(s0.x - 9),(s0.y - 46),1,1,0,s0.image_blend,1);
}
}
};
// gml_GlobalScript_draw_background.gml
$F.draw_background = function(arg0,arg1,arg2){ const s0 = this;
{
$f.draw_sprite.call(s0,arg0,0,arg1,arg2);
}
};
// gml_GlobalScript_draw_background_ext.gml
$F.draw_background_ext = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7){ const s0 = this;
{
$f.draw_sprite_ext.call(s0,arg0,0,arg1,arg2,arg3,arg4,arg5,arg6,arg7);
}
};
// gml_GlobalScript_draw_enemyCard.gml
$F.draw_enemyCard = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6){ const s0 = this;
{
var spec = $f.asset_get_index.call(s0,($f.object_get_name.call(s0,$F.get_enemy_from_type.call(s0,(arg0 - 10000))) + "_ingame"));
if ($t(((spec == (-(1)))))) { spec = $f.asset_get_index.call(s0,($f.object_get_name.call(s0,$F.get_enemy_from_type.call(s0,(arg0 - 10000))) + "_idle")); }
var specLayer = $f.asset_get_index.call(s0,($f.object_get_name.call(s0,$F.get_enemy_from_type.call(s0,(arg0 - 10000))) + "_layer"));
var spectype = 0;
if ($t(((arg0 == 10016)))) { spectype = 2; }
if ($t(((arg0 == 10005)))) { spectype = 6; }
$f.draw_sprite_ext.call(s0,spec,spectype,arg1,(arg2 + 14),arg3,arg4,arg5,arg6,s0.image_alpha);
if ($t(((specLayer != (-(1)))))) { $f.draw_sprite_ext.call(s0,specLayer,spectype,arg1,(arg2 + 14),arg3,arg4,arg5,$f.make_colour_rgb.call(s0,255,124,216),s0.image_alpha); }
if ($t(((spec == (264/*o_hardhead_ingame*/))))) { $f.draw_sprite_ext.call(s0,(263/*hardhead_hat*/),spectype,arg1,(arg2 + 14),arg3,arg4,arg5,(16777215),s0.image_alpha); }
if ($t(((spec == (239/*o_mrShy_idle*/))))) { $f.draw_sprite_ext.call(s0,(241/*o_mrShy_mask*/),spectype,arg1,(arg2 + 14),arg3,arg4,arg5,(16777215),s0.image_alpha); }
}
};
// gml_GlobalScript_draw_enemyCardFriendBall.gml
$F.draw_enemyCardFriendBall = function(arg0,arg1,arg2){ const s0 = this;
{
var fBSprite = $G.friendBalledSprite;
var fBIndex = 0;
if ($t((($G.friendBalledSprite == (264/*o_hardhead_ingame*/))))) { fBSprite = (269/*o_hardhead_idle*/); }
if ($t((($G.friendBalledSprite == (238/*o_mrShy_ingame*/))))) { fBSprite = (239/*o_mrShy_idle*/); }
if ($t((($G.friendBalledSprite == (285/*o_moms_hand_idle*/))))) { fBIndex = 2; }
if ($t((($G.friendBalledSprite == (257/*o_biter_idle*/))))) { fBIndex = 6; }
$f.draw_sprite_ext.call(s0,fBSprite,fBIndex,arg0,(arg1 + 11),(-(0.66)),0.66,0,s0.image_blend,arg2);
}
};
// gml_GlobalScript_draw_pause_menu.gml
$F.draw_pause_menu = function(){ const s0 = this;
{
var pressed = ($t($G.is_mobile_val) ? $f.mouse_check_button_released.call(s0,(1)) : $f.mouse_check_button_pressed.call(s0,(1)));
var isaacFrame = 3;
if ($t(((!($t($G.settings)))))) {
var firstButton = 1;
if ($t(((($B.room == (0/*r_menu*/)) && $t($f.file_exists.call(s0,$G.currentRunFile)))))) { firstButton = 0; }
for (s0.pButt = firstButton; (s0.pButt < 5); (s0.pButt++)) {
var xx = ($B.room_width / 2);
var yy = ((($B.room_height / 2)) + ((20 * s0.pButt)));
var txt = "";
var txt2 = "";
var loopOffset = $G.savedLoop;
var levelOffset = $F.loc.call(s0,("stageName" + $f.string.call(s0,1)));
if ($t((($G.savedLevel < 12)))) {
levelOffset = $F.loc.call(s0,("stageName" + $f.string.call(s0,($G.savedLevel + 1))));
} else {
levelOffset = $F.loc.call(s0,("stageName" + $f.string.call(s0,1)));
loopOffset = ($G.savedLoop + 1);
}
if ($t(((s0.pButt == 0)))) {
txt = $F.loc.call(s0,"gamePausedContinue");
if ($t(((loopOffset == 1)))) { txt2 = levelOffset; } else { txt2 = (((levelOffset + ", ") + $F.loc.call(s0,"loop")) + $f.string.call(s0,loopOffset)); }
}
if ($t(((s0.pButt == 1)))) {
if ($t((($B.room == (0/*r_menu*/))))) { txt = $F.loc.call(s0,"gamePausedNewRun"); } else { txt = $F.loc.call(s0,"gamePausedContinue"); }
}
if ($t(((s0.pButt == 2)))) {
if ($t((($B.room == (0/*r_menu*/))))) {
txt = $F.loc.call(s0,"gamePausedStats");
} else {
txt = $F.loc.call(s0,"gamePausedRestart");
txt2 = $F.loc.call(s0,"gamePausedDescriptionRestart");
}
}
if ($t(((s0.pButt == 3)))) { txt = $F.loc.call(s0,"gamePausedSettings"); }
if ($t(((s0.pButt == 4)))) {
if ($t((($B.room == (0/*r_menu*/))))) {
txt = $F.loc.call(s0,"gamePausedQuit");
} else {
txt = $F.loc.call(s0,"gamePausedQuitToMenu");
txt2 = $F.loc.call(s0,"gamePausedDescriptionQuitToMenu");
}
}
if ($t(((((($G.cursorx > (((xx - (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) - 4))) && ($G.cursorx < (((xx + (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) + 4)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))))))) {
if ($t((((($G.pauseSounds[s0.pButt] == false) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
($G.pauseSounds ??= [])[s0.pButt] = true;
$F.s_play.call(s0,(203/*snd_blip*/),(1.3 - ((s0.pButt * 0.1))),(1.3 - ((s0.pButt * 0.1))));
}
if ($t(((($t(pressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t((((s0.pButt == 0) && ($B.room == (0/*r_menu*/)))))) {
s0.hasgamestate = $F.game_state_exists.call(s0);
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
$G.gameMode = (-(1));
$G.gamestarttimer = 1;
if ($t(((!($t($G.fastMode)))))) {
var gamestart = $f.audio_play_sound.call(s0,(233/*mus_lalala*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
}
if ($t(((s0.pButt == 1)))) {
if ($t((($B.room != (0/*r_menu*/))))) {
s0.paused = false;
$f.instance_activate_all.call(s0);
$f.audio_resume_all.call(s0);
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
} else {
s0.menu_mode = 0;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
}
if ($t((((s0.pButt == 2) && ($B.room == (0/*r_menu*/)))))) {
s0.menu_mode = 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
if ($t(((s0.pButt == 3)))) {
$G.settings = true;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
if ($t((((s0.pButt == 4) && ($B.room == (0/*r_menu*/)))))) {
$F.s_play.call(s0,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
for (const s1 of $with(s0, ((14/*o_overgame*/)))) { s1.hasgamestate = 0; }
}
}
if ($t(((($t($f.mouse_check_button.call(s0,(1))) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t((((s0.pButt == 2) && ($B.room != (0/*r_menu*/)))))) {
$G.restartTimer += ((1 + $G.fastMode));
if ($t((($G.restartTimer >= 80)))) {
$F.s_play.call(s0,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
$G.superrestart = true;
}
} else { if ($t((((s0.pButt == 4) && ($B.room != (0/*r_menu*/)))))) {
$G.restartTimer += ((1 + $G.fastMode));
if ($t((($G.restartTimer >= 80)))) {
$F.s_play.call(s0,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
}
} }
if ($t((($G.restartTimer == 2)))) { $F.s_play.call(s0,(34/*s_charger_precharge*/),(0.9 * ((1 + $G.fastMode)))); }
} else {
$G.restartTimer = 0;
$f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/));
}
if ($t((($t((((s0.pButt == 2) || (s0.pButt == 4)))) && ($B.room != (0/*r_menu*/)))))) {
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),0,(xx + 95),(yy + 3),1,1,s0.image_angle,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),(1 + (($G.restartTimer / 2))),(xx + 95),(yy + 3),1,1,s0.image_angle,(65280),($G.restartTimer / 80));
} else {
$G.restartTimer = 0;
$f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/));
}
$F.text.call(s0,xx,(yy + 2),txt,65535,1);
if ($t(((($B.room != (0/*r_menu*/)) || $t((((($B.room == (0/*r_menu*/)) && (s0.pButt != 2)) && (s0.pButt != 4)))))))) { $F.text.call(s0,($B.room_width / 2),($B.room_height - 13),txt2,8421504,1); }
isaacFrame = (s0.pButt - 1);
} else {
($G.pauseSounds ??= [])[s0.pButt] = false;
$F.text.call(s0,xx,yy,txt,16777215,1);
}
}
} else {
for (s0.pButt = 0; (s0.pButt < 9); (s0.pButt++)) {
var xx = ($B.room_width / 2);
var yy = ((((($B.room_height / 2)) - 21)) + ((20 * s0.pButt)));
var txt = "";
var txt2 = "";
if ($t(((s0.pButt == 0)))) {
txt = (($F.loc.call(s0,"gameSettingMusic") + ": ") + $f.string.call(s0,$G.volumeMusic));
txt2 = $F.loc.call(s0,"gameSettingDescriptionSound");
}
if ($t(((s0.pButt == 1)))) {
txt = (($F.loc.call(s0,"gameSettingSound") + ": ") + $f.string.call(s0,$G.volumeSound));
txt2 = $F.loc.call(s0,"gameSettingDescriptionSound");
}
if ($t(((s0.pButt == 2)))) { txt = ($t($G.musicSpeed) ? $F.loc.call(s0,"gameSettingMusicSpeed1") : $F.loc.call(s0,"gameSettingMusicSpeed2")); }
if ($t(((s0.pButt == 3)))) { txt = ($t($G.flashingEffects) ? $F.loc.call(s0,"gameSettingFlashingEffectsOn") : $F.loc.call(s0,"gameSettingFlashingEffectsOff")); }
if ($t(((s0.pButt == 4)))) { txt = ($t($G.autoPause) ? $F.loc.call(s0,"gameSettingAutoPauseOn") : $F.loc.call(s0,"gameSettingAutoPauseOff")); }
if ($t(((s0.pButt == 5)))) {
if ($t(((!($t($G.is_mobile_val)))))) {
txt = ($t($f.window_get_fullscreen.call(s0)) ? $F.loc.call(s0,"gameSettingWindowMode") : $F.loc.call(s0,"gameSettingFullscreen"));
txt2 = $F.loc.call(s0,"gameSettingDescriptionFullscreen");
} else {
txt = $F.loc.call(s0,("gameSettingCardStyle" + (($t($G.cardStyle) ? "Horizontal" : "Vertical"))));
txt2 = $F.loc.call(s0,"gameSettingDescriptionCardStyle");
}
}
if ($t(((s0.pButt == 6)))) { txt = $F.loc.call(s0,"gameSettingLanguage"); }
if ($t(((s0.pButt == 7)))) { txt = $F.loc.call(s0,("gameSettingFastMode" + (($t($G.fastMode) ? "On" : "Off")))); }
if ($t(((s0.pButt == 8)))) { txt = $F.loc.call(s0,"gamePausedBack"); }
if ($t(((((($G.cursorx > (((xx - (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) - 4))) && ($G.cursorx < (((xx + (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) + 4)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))))))) {
if ($t((((($G.pauseSounds[s0.pButt] == false) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
($G.pauseSounds ??= [])[s0.pButt] = true;
$F.s_play.call(s0,(203/*snd_blip*/),(1.3 - ((s0.pButt * 0.1))),(1.3 - ((s0.pButt * 0.1))));
}
if ($t(((($t($f.mouse_check_button_pressed.call(s0,(2))) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t(((s0.pButt == 0)))) {
if ($t((($G.volumeMusic > 0)))) { $G.volumeMusic -= 10; } else { $G.volumeMusic = 100; }
if ($t((($B.room != (0/*r_menu*/))))) {
s0.snd = $f.audio_play_sound.call(s0,(87/*s_tear_negative*/),0.5,0);
$f.audio_sound_pitch.call(s0,s0.snd,$f.random_range.call(s0,0.8,1));
$f.audio_sound_gain.call(s0,s0.snd,$G.volumeMusic,0);
}
$F.save_data_global.call(s0,"volumeMusic",$G.volumeMusic);
}
if ($t(((s0.pButt == 1)))) {
if ($t((($G.volumeSound > 0)))) { $G.volumeSound -= 10; } else { $G.volumeSound = 100; }
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1);
$F.save_data_global.call(s0,"volumeSound",$G.volumeSound);
}
}
if ($t(((($t(pressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t(((s0.pButt == 0)))) {
if ($t((($G.volumeMusic < 100)))) { $G.volumeMusic += 10; } else { $G.volumeMusic = 0; }
if ($t((($B.room != (0/*r_menu*/))))) {
s0.snd = $f.audio_play_sound.call(s0,(87/*s_tear_negative*/),0.5,0);
$f.audio_sound_pitch.call(s0,s0.snd,$f.random_range.call(s0,0.8,1));
$f.audio_sound_gain.call(s0,s0.snd,$G.volumeMusic,0);
}
$F.save_data_global.call(s0,"volumeMusic",$G.volumeMusic);
}
if ($t(((s0.pButt == 1)))) {
if ($t((($G.volumeSound < 100)))) { $G.volumeSound += 10; } else { $G.volumeSound = 0; }
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1);
$F.save_data_global.call(s0,"volumeSound",$G.volumeSound);
}
if ($t(((s0.pButt == 2)))) {
$G.musicSpeed = (!($t($G.musicSpeed)));
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
$F.save_data_global.call(s0,"musicSpeed",$G.musicSpeed);
}
if ($t(((s0.pButt == 3)))) {
$G.flashingEffects = (!($t($G.flashingEffects)));
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
$F.save_data_global.call(s0,"flashingEffects",$G.flashingEffects);
}
if ($t(((s0.pButt == 4)))) {
$G.autoPause = (!($t($G.autoPause)));
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
$F.save_data_global.call(s0,"autoPause",$G.autoPause);
}
if ($t(((s0.pButt == 5)))) {
if ($t(((!($t($G.is_mobile_val)))))) {
if ($t(($f.window_get_fullscreen.call(s0)))) {
$F.s_play.call(s0,(201/*s_switch*/),0.8,0.8);
$f.window_set_fullscreen.call(s0,false);
} else {
$F.s_play.call(s0,(201/*s_switch*/),1.1,1.1);
$f.window_set_fullscreen.call(s0,true);
}
$F.save_data_global.call(s0,"fullscreen",$f.window_get_fullscreen.call(s0));
} else {
if ($t(($G.cardStyle))) { $F.s_play.call(s0,(201/*s_switch*/),0.8,0.8); } else { $F.s_play.call(s0,(201/*s_switch*/),1.1,1.1); }
$G.cardStyle = (!($t($G.cardStyle)));
$F.save_data_global.call(s0,"cardStyle",$G.cardStyle);
}
}
if ($t(((s0.pButt == 6)))) {
var langindex = $f.ds_list_find_index.call(s0,$G.languages,$G.language);
var newlang = (langindex + 1);
if ($t(($F.__is_undefined_override.call(s0,$f.ds_list_find_value.call(s0,$G.languages,newlang))))) { newlang = 0; }
$G.language = $f.ds_list_find_value.call(s0,$G.languages,newlang);
$F.save_data_global.call(s0,"language",$G.language);
if ($t((($G.language == "ru")))) { $F.s_play.call(s0,(212/*s_lang_rus*/),1,1); } else { $F.s_play.call(s0,(11/*s_bbf_explosion*/),1,1); }
$f.show_debug_message.call(s0,$G.language);
$F.locale_set.call(s0,$G.language);
}
if ($t(((s0.pButt == 7)))) {
$G.fastMode = (!($t($G.fastMode)));
$F.save_data_global.call(s0,"fastMode",$G.fastMode);
$F.s_play.call(s0,($t($G.fastMode) ? (61/*s_speed_increase*/) : (62/*s_speed_decrease*/)));
}
if ($t(((s0.pButt == 8)))) {
$G.settings = false;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
}
$F.text.call(s0,xx,(yy + 2),txt,65535,1);
$F.text.call(s0,($B.room_width / 2),($B.room_height - 13),txt2,8421504,1);
isaacFrame = 0;
} else {
($G.pauseSounds ??= [])[s0.pButt] = false;
$F.text.call(s0,xx,yy,txt,16777215,1);
}
}
}
if ($t((($B.room != (0/*r_menu*/))))) { $f.draw_sprite_ext.call(s0,(20/*ui_pause_isaac*/),isaacFrame,($B.room_width / 2),56,1,1,0,s0.image_blend,1); }
$f.draw_set_halign.call(s0,(2));
$F.text.call(s0,($B.room_width - 8),($B.room_height - 15),$G.version,$F.__verCol(),1);
$f.draw_set_halign.call(s0,(1));
}
};
$F.scr_draw_social_buttons = function(){ const s0 = this;
{
var pressed = ($t($G.is_mobile_val) ? $f.mouse_check_button_released.call(s0,(1)) : $f.mouse_check_button_pressed.call(s0,(1)));
var startype = 0;
if ($t(((((($G.cursorx > 0) && ($G.cursorx < 32)) && ($G.cursory > (($B.room_height - 64)))) && ($G.cursory < (($B.room_height - 32))))))) {
if ($t((($G.soundSocialTwitter == false)))) {
$G.soundSocialTwitter = true;
$F.s_play.call(s0,(100/*s_deserter_fire1*/),0.8,1);
}
startype = 1;
if ($t(((($t(pressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
$f.url_open.call(s0,"https://twitter.com/Doctor_Hummer");
}
$F.text.call(s0,($B.room_width / 2),($B.room_height - 13),$F.loc.call(s0,"gamePausedSocialTwitter"),8421504,1);
} else {
$G.soundSocialTwitter = false;
}
$f.draw_sprite_ext.call(s0,(36/*ui_social_button*/),(0 + startype),0,($B.room_height - 64),1,1,0,(16777215),1);
var startype2 = 0;
if ($t(((((($G.cursorx > 0) && ($G.cursorx < 32)) && ($G.cursory > (($B.room_height - 32)))) && ($G.cursory < $B.room_height))))) {
if ($t((($G.soundSocialDiscord == false)))) {
$G.soundSocialDiscord = true;
$F.s_play.call(s0,(101/*s_deserter_fire2*/),0.8,1);
}
startype2 = 1;
if ($t(((($t(pressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
$f.url_open.call(s0,"https://discord.gg/w63vD6U");
}
$F.text.call(s0,($B.room_width / 2),($B.room_height - 13),$F.loc.call(s0,"gamePausedSocialDiscord"),8421504,1);
} else {
$G.soundSocialDiscord = false;
}
$f.draw_sprite_ext.call(s0,(36/*ui_social_button*/),(2 + startype2),0,($B.room_height - 32),1,1,0,(16777215),1);
}
};
// gml_GlobalScript_draw_price.gml
$F.draw_price = function(arg0,arg1,arg2,arg3,arg4,arg5){ const s0 = this;
{
if ($t(($G.hardmode))) {
var h = $f.floor.call(s0,(arg2 / 50));
var xx2 = (arg0 + 20);
var yy2 = (arg1 + 29);
if ($t((arg5))) {
xx2 = (arg0 + 20);
yy2 = (arg1 + 36);
}
var shift = 0;
if ($t(((((arg2 % 50)) != 0)))) { shift = 3; }
var offset = (((3 * h)) + shift);
if ($t((((s0.object_index != (16/*o_background*/)) && (s0.object_index != (104/*o_reward*/)))))) { offset = 0; }
for (s0.n = 0; (s0.n < $f.ceil.call(s0,(arg2 / 50))); (s0.n++)) { $f.draw_sprite_ext.call(s0,(16/*ui_heart_hardcore_small*/),5,(((xx2 + ((6 * s0.n)))) - offset),yy2,1,1,0,s0.image_blend,arg4); }
for (s0.n = 0; (s0.n < h); (s0.n++)) {
var grayindex = 0;
if ($t(((((((s0.n * 50)) >= $G.hearts) && (s0.object_index != (16/*o_background*/))) && (s0.object_index != (104/*o_reward*/)))))) { grayindex = 2; }
$f.draw_sprite_ext.call(s0,(16/*ui_heart_hardcore_small*/),($t((($G.hearts == ((((s0.n * 50)) + 25))))) ? 4 : ((1 + grayindex))),(((xx2 + ((6 * s0.n)))) - offset),yy2,1,1,0,s0.image_blend,arg4);
}
if ($t(((((arg2 % 50)) != 0)))) {
var grayindex = 0;
if ($t(((((arg2 > $G.hearts) && (s0.object_index != (16/*o_background*/))) && (s0.object_index != (104/*o_reward*/)))))) { grayindex = 2; }
$f.draw_sprite_ext.call(s0,(16/*ui_heart_hardcore_small*/),(0 + grayindex),(((xx2 + ((6 * h)))) - offset),yy2,1,1,0,s0.image_blend,arg4);
}
} else {
$f.draw_set_halign.call(s0,(2));
$F.text.call(s0,(arg0 + 45),(arg1 + 36),arg2,arg3,arg4);
$f.draw_set_halign.call(s0,(1));
}
}
};
// gml_GlobalScript_draw_rectangle_plain.gml
$F.draw_rectangle_plain = function(arg0,arg1,arg2,arg3,arg4 = $f.draw_get_color.call(this),arg5 = $f.draw_get_alpha.call(this)){ const s0 = this;
{
var _c = $f.draw_get_color.call(s0);
var _a = $f.draw_get_alpha.call(s0);
$f.draw_set_color.call(s0,arg4);
$f.draw_set_alpha.call(s0,arg5);
$f.draw_rectangle.call(s0,arg0,arg1,arg2,arg3,0);
$f.draw_set_alpha.call(s0,_a);
$f.draw_set_color.call(s0,_c);
}
};
// gml_GlobalScript_drop_coin.gml
$F.drop_coin = function(arg0){ const s0 = this;
{
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(78/*o_pickup_penny*/));
s0.a.direction = $f.random_range.call(s0,70,110);
s0.a.speed = (1 + $f.random.call(s0,2));
if ($t((arg0))) {
if ($t((($f.irandom.call(s0,33) == 1)))) {
s0.a.value = 5;
s0.a.sprite_index = (58/*pickup_nickel*/);
s0.a.pickup_sound = (26/*s_pickup_nickel*/);
}
if ($t((($f.irandom.call(s0,99) == 1)))) {
s0.a.value = 10;
s0.a.sprite_index = (59/*pickup_dime*/);
s0.a.pickup_sound = (27/*s_pickup_dime*/);
}
}
return s0.a;
}
};
// gml_GlobalScript_evil_tiles.gml
$F.evil_tiles = function(){ const s0 = this;
{
var enemyCount = 0;
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,(67/*o_tile*/))); s0.ii += 1) {
var o = $f.instance_find.call(s0,(67/*o_tile*/),s0.ii);
if ($t((($t((($t((((o.object_index == (69/*o_sorbet*/)) || (o.object_index == (70/*o_iceberg*/))))) && (o.trappedbaby == (-(1)))))) || $t((((o.object_index == (68/*o_poop*/)) && (o.sprite_index == (303/*s_poop_golden*/))))))))) { (enemyCount++); }
}
return enemyCount;
}
};
// gml_GlobalScript_file_read.gml
$F.file_read = function(arg0){ const s0 = this;
{
var str = "";
var f = $f.file_text_open_read.call(s0,arg0);
while ($t(((!($t($f.file_text_eof.call(s0,f))))))) {
str += $f.file_text_read_string.call(s0,f);
$f.file_text_readln.call(s0,f);
}
$f.file_text_close.call(s0,f);
return str;
}
};
// gml_GlobalScript_frost_bite.gml
$F.frost_bite = function(){ const s0 = this;
{
if ($t((($t($F.check_item.call(s0,0,12)) && ($X.other.charmed == (-(1))))))) {
if ($t((($t(((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/)) && $t((($t((($t(s0.extinguished) && $t((((s0.type == 28) || (s0.type == 29))))))) || $t((((s0.type != 28) && (s0.type != 29)))))))))) || ($f.object_get_parent.call(s0,s0.object_index) == (81/*o_enemy*/)))))) {
if ($t((($X.other.frozen == 0)))) { $F.s_play.call(s0,(85/*s_tear_snow*/),0.8,1); }
$X.other.frozen = 6;
}
}
}
};
// gml_GlobalScript_get_baby_data.gml
$F.get_baby_data = function(arg0,arg1){ const s0 = this;
{
var a = 0;
var b = 0;
var c = true;
var n = "LilCHAD";
var pool = "normal";
var ch = $G.challengeType;
switch ((arg1)) {
case 2: {
a = 100;
if ($t(((ch == 6)))) { a = 400; }
b = 330;
n = "BBobby";
break;
}
case 3: {
a = 50;
if ($t(((ch == 6)))) { a = 200; }
b = 500;
n = "LilCHAD";
break;
}
case 4: {
a = 50;
if ($t(((ch == 6)))) { a = 200; }
b = 990;
c = false;
n = "CubeofMeat";
break;
}
case 5: {
a = 25;
if ($t(((ch == 6)))) { a = 100; }
b = 990;
c = false;
n = "BobsBrain";
break;
}
case 6: {
a = 200;
b = 400;
n = "LilLoki";
break;
}
case 7: {
a = 175;
b = 400;
n = "HarlequinBaby";
break;
}
case 8: {
a = 125;
b = 400;
n = "WizBaby";
break;
}
case 9: {
a = 175;
b = 550;
n = "FreezerBaby";
break;
}
case 10: {
a = 300;
b = 1200;
c = false;
n = "HallowedGround";
break;
}
case 11: {
a = 150;
b = 1200;
c = false;
n = "BBF";
break;
}
case 12: {
a = 50;
b = 500;
c = false;
n = "FartingBaby";
break;
}
case 13: {
a = 125;
b = 500;
n = "MongoBaby";
break;
}
case 14: {
a = 150;
b = 500;
n = "LittleSteven";
break;
}
case 15: {
a = 175;
b = 600;
c = false;
n = "MultidimensionalBaby";
break;
}
case 16: {
a = 150;
b = 400;
n = "SpiderBaby";
break;
}
case 17: {
a = 150;
b = 600;
n = "RainbowBaby";
break;
}
case 18: {
a = 175;
b = 400;
n = "RubberSoul";
break;
}
case 19: {
a = 150;
b = 500;
n = "GhostBaby";
break;
}
case 20: {
a = 125;
b = 330;
n = "SpikeBaby";
break;
}
case 21: {
a = 200;
b = 600;
c = false;
n = "MysteryEgg";
break;
}
case 22: {
a = 200;
b = 550;
n = "DemonBaby";
pool = "evil";
break;
}
case 23: {
a = 125;
b = 990;
c = false;
n = "ToothNail";
break;
}
case 24: {
a = 100;
b = 990;
c = false;
n = "AcidBaby";
break;
}
case 25: {
a = 175;
b = 550;
n = "Abel";
break;
}
case 26: {
a = 125;
b = 990;
c = false;
n = "DryBaby";
break;
}
case 27: {
a = 250;
b = 600;
n = "Deserter";
pool = "evil";
break;
}
case 28: {
a = 200;
b = 600;
n = "CrispyBaby";
break;
}
case 29: {
a = 175;
b = 600;
c = false;
n = "PaschalCandle";
break;
}
case 30: {
a = 150;
b = 600;
n = "Pegasus";
break;
}
case 31: {
a = 50;
b = 1200;
c = false;
n = "Snowball";
break;
}
case 32: {
a = 666;
b = 1000;
c = false;
n = "LostSoul";
break;
}
case 33: {
a = 125;
b = 425;
c = false;
n = "DoubleBaby";
break;
}
case 34: {
a = 175;
b = 600;
n = "Fistuloid";
break;
}
case 35: {
a = 75;
b = 990;
c = false;
n = "JuicySack";
break;
}
case 36: {
a = 175;
b = 560;
n = "PsychicBaby";
break;
}
case 37: {
a = 200;
b = 600;
n = "Peeping";
break;
}
case 38: {
a = 0;
b = 400;
c = false;
n = "Imp";
break;
}
case 39: {
a = 175;
b = 550;
n = "FiendBaby";
pool = "evil";
break;
}
case 40: {
a = 175;
b = 550;
n = "Parasitoid";
break;
}
case 41: {
a = 200;
b = 550;
n = "BrainWorm";
break;
}
case 42: {
a = 75;
b = 990;
c = false;
n = "BallofBandages";
break;
}
case 43: {
a = 150;
b = 400;
n = "Pluto";
break;
}
case 44: {
a = 325;
b = 600;
n = "LilKeeper";
break;
}
case 45: {
a = 200;
b = 600;
n = "RedMaw";
break;
}
case 46: {
a = 50;
b = 500;
n = "CursedBaby";
break;
}
case 1000: {
b = 2400;
c = false;
break;
}
case 1001: {
b = 3600;
c = false;
break;
}
case 1002: {
b = 900;
break;
}
case 1003: {
b = 3600;
c = false;
break;
}
case 1004: {
b = 3600;
c = false;
break;
}
case 1005: {
b = 1200;
c = false;
break;
}
case 1006: {
b = 2400;
c = false;
break;
}
case 1007: {
b = 2400;
c = false;
if ($t((($G.friendBalled != (-(1)))))) { c = true; }
break;
}
case 1008: {
b = 3600;
c = false;
break;
}
case 1009: {
b = 2400;
c = false;
if ($t((($G.babyPacked != (-(1)))))) { c = true; }
break;
}
case 1010: {
b = 3600;
c = false;
break;
}
case 1011: {
b = 3600;
c = false;
break;
}
case 1012: {
b = 900;
break;
}
case 1013: {
b = 3600;
c = false;
if ($t((($G.challengeType == 3)))) {
a = 225;
b = 990;
}
break;
}
case 1014: {
b = 2400;
c = false;
break;
}
case 1016: {
b = 2400;
c = false;
if ($t((($G.dropper != (-(1)))))) { c = true; }
break;
}
case 10000: {
b = 400;
break;
}
case 10001: {
b = 200;
break;
}
case 10002: {
b = 1200;
c = false;
if ($t(((ch == 4)))) { c = true; }
break;
}
case 10003: {
b = 800;
c = false;
break;
}
case 10004: {
b = 800;
c = false;
break;
}
case 10005: {
b = 1600;
c = false;
break;
}
case 10006: {
b = 600;
c = false;
break;
}
case 10007: {
b = 2400;
c = false;
break;
}
case 10008: {
b = 3600;
c = false;
break;
}
case 10009: {
b = 1200;
c = false;
break;
}
case 10010: {
b = 3600;
c = false;
break;
}
case 10011: {
b = 600;
c = false;
break;
}
case 10012: {
b = 3600;
c = false;
break;
}
case 10013: {
b = 2400;
c = false;
break;
}
case 10014: {
b = 3600;
c = false;
break;
}
case 10015: {
b = 3600;
c = false;
break;
}
case 10016: {
b = 3600;
c = false;
break;
}
case 10017: {
b = 3600;
c = false;
break;
}
case 10018: {
b = 2400;
c = false;
break;
}
case 10019: {
b = 3600;
c = false;
break;
}
default: {
var sid = $f.string.call(s0,arg1);
a = 0;
b = 3;
c = true;
n = "BBobby";
if ($t((((arg1 > 2) && (arg1 < 1000))))) {
var baby = $f.variable_struct_get.call(s0,$G.modBabies,sid);
if ($t(((!($t($F.__is_undefined_override.call(s0,baby))))))) {
var card = baby.card;
if ($t(($F.__is_undefined_override.call(s0,card)))) { break; }
a = card.price;
b = card.charge;
c = card.charge_status;
n = baby.ind;
}
} else { if ($t((((arg1 > 1000) && (arg1 < 10000))))) {
var item = $f.variable_struct_get.call(s0,$G.modActives,sid);
if ($t(((!($t($F.__is_undefined_override.call(s0,item))))))) {
var card = item.card;
if ($t(($F.__is_undefined_override.call(s0,card)))) { break; }
b = card.reload_time;
c = card.charge_status;
a = card.price;
}
} else { if ($t(((arg1 > 10000)))) {

} } }
break;
}
}
if ($t(((arg0 == "price")))) { return a; }
if ($t(((arg0 == "charge")))) { return b; }
if ($t(((arg0 == "charge_status")))) {
if ($t((c))) { return b; } else { return 0; }
}
if ($t(((arg0 == "name")))) { return n; }
if ($t(((arg0 == "pool")))) { return pool; }
}
};
// gml_GlobalScript_get_danger_timer.gml
$F.get_danger_timer = function(){ const s0 = this;
{
s0.danger = ($t($F.get_dangersense_style.call(s0,s0.shoottype)) && (s0.myBoomerang == (-(4))));
if ($t(((s0.shoottype == 25)))) { $F.get_dangersense_ghost.call(s0); }
if ($t(((s0.object_index == (35/*o_baby_MongoBaby*/))))) {
var babybehind = $f.collision_rectangle.call(s0,(s0.x - 50),(s0.y - 5),(s0.x + 5),(s0.y + 5),(23/*o_baby*/),false,true);
if ($t(((babybehind != (-(4)))))) {
if ($t(((babybehind.shoottype != (-(1)))))) {
s0.shoottypeBack = babybehind.shoottype;
s0.danger = ($t($F.get_dangersense_style.call(s0,s0.shoottypeBack)) && (s0.myBoomerang == (-(4))));
if ($t(((s0.shoottypeBack == 25)))) { $F.get_dangersense_ghost.call(s0); }
}
}
}
}
};
// gml_GlobalScript_get_dangersense_ghost.gml
$F.get_dangersense_ghost = function(){ const s0 = this;
{
var width = 640;
var height = 360;
var checkside = 0;
if ($t(((s0.image_xscale < 0)))) { checkside = (width - 16); } else { checkside = 180; }
var s = 0;
if ($t((s0.smart))) { s = 45; }
s0.ghostDanger = ($F.check_for_enemy.call(s0,(((width + 160)) - s0.x),s0.y,(((width + 160)) - s0.x),(((((height + 35)) - s0.y) - 5) - s),checkside,((((((height + 35)) - s0.y)) + 5) + s),1,false,s0.id) != (-(4)));
}
};
// gml_GlobalScript_get_dangersense_style.gml
$F.get_dangersense_style = function(arg0){ const s0 = this;
{
var a = false;
var width = 640;
var height = 360;
var checkside = 0;
if ($t(((s0.image_xscale > 0)))) { checkside = (width - 16); } else { checkside = 90; }
var s = 0;
if ($t((s0.smart))) { s = 45; }
switch ((arg0)) {
case 2: {

}
case 9: {

}
case 19: {

}
case 25: {

}
case 28: {

}
case 30: {

}
case 34: {

}
case 36: {

}
case 40: {

}
case 44: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,((s0.y - 12) - s),checkside,((s0.y + 5) + s),1,false,s0.id) != (-(4)));
break;
}
case 6: {
if ($t(((!($t(s0.flipped)))))) { a = (($F.check_for_enemy.call(s0,s0.x,s0.y,90,((s0.y - 12) - s),(width - 16),((s0.y + 5) + s),1,false,s0.id) != (-(4))) || ($F.check_for_enemy.call(s0,s0.x,s0.y,((s0.x - 7) - s),22,((s0.x + 7) + s),(height - 22),1,false,s0.id) != (-(4)))); } else { a = (($F.check_for_enemy_line.call(s0,s0.x,s0.y,(s0.x - 360),(s0.y + 360),(s0.x + 360),(s0.y - 360),1,false,s0.id) != (-(4))) || ($F.check_for_enemy_line.call(s0,s0.x,s0.y,(s0.x - 360),(s0.y - 360),(s0.x + 360),(s0.y + 360),1,false,s0.id) != (-(4)))); }
break;
}
case 7: {
a = (($F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,(((s0.y - 12) - 45) - s),checkside,(((((s0.y + 5)) - 45)) + s),1,false,s0.id) != (-(4))) || ($F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,(((((s0.y - 12)) + 45)) - s),checkside,(((s0.y + 5) + 45) + s),1,false,s0.id) != (-(4))));
break;
}
case 8: {
a = (($F.check_for_enemy_line.call(s0,s0.x,s0.y,s0.x,s0.y,(s0.x + ((360 * s0.image_xscale))),(s0.y - 360),1,false,s0.id) != (-(4))) || ($F.check_for_enemy_line.call(s0,s0.x,s0.y,s0.x,s0.y,(s0.x + ((360 * s0.image_xscale))),(s0.y + 360),1,false,s0.id) != (-(4))));
break;
}
case 14: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,((s0.y - 12) - 45),checkside,((s0.y + 5) + 45),1,false,s0.id) != (-(4)));
break;
}
case 16: {

}
case 18: {

}
case 39: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,(s0.x + ((s0.image_xscale * 6))),((s0.y - 12) - s),checkside,((s0.y + 5) + s),1,true,s0.id) != (-(4)));
break;
}
case 22: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,(s0.x - 100),(s0.y - 110),(s0.x + 100),(s0.y + 90),1,true,s0.id) != (-(4)));
break;
}
case 27: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,(s0.x + ((25 * s0.image_xscale))),((s0.y - 12) - 45),$f.clamp.call(s0,(s0.x + ((((105 + s)) * s0.image_xscale))),90,(width - 16)),((s0.y + 5) + 45),1,true,s0.id) != (-(4)));
break;
}
case 37: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,90,45,(width - 16),(height - 45),2,false,s0.id) != (-(4)));
break;
}
case 38: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,((s0.y - 12) - s),$f.clamp.call(s0,(s0.x + ((((135 + ((((s0.strong - 1)) * 45)))) * s0.image_xscale))),90,(width - 16)),((s0.y + 5) + s),1,false,s0.id) != (-(4)));
break;
}
case 41: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,45,checkside,(height - 45),1,false,s0.id) != (-(4)));
break;
}
case 43: {
a = ($F.check_for_enemy.call(s0,s0.x,s0.y,(s0.x - 66),(s0.y - 50),(s0.x + 66),(s0.y + 50),1,false,s0.id) != (-(4)));
break;
}
default: {
a = 0;
break;
}
}
return a;
}
};
// gml_GlobalScript_get_enemy_drawing_data.gml
$F.get_enemy_drawing_data = function(arg0,arg1){ const s0 = this;
{
var ms = 1;
var is = 1;
switch ((arg0)) {
case (213/*o_fly_idle*/): {
is = 3;
break;
}
case (223/*o_fatty_idle*/): {
ms = 1.15;
break;
}
case (252/*o_plum_idle*/): {
is = 1.6;
ms = 1.15;
break;
}
case (227/*o_trite_idle*/): {
is = 1.6;
ms = 1.1;
break;
}
case (257/*o_biter_idle*/): {
is = 1.6;
break;
}
case (260/*o_gurgle_idle*/): {
is = 1.5;
break;
}
case (269/*o_hardhead_idle*/): {
ms = 1.1;
break;
}
case (247/*o_mulliboom_idle*/): {
ms = 1.1;
break;
}
case (229/*o_squirt_idle*/): {
is = 1.6;
ms = 1.15;
break;
}
case (273/*o_stoner_idle*/): {
is = 1.5;
ms = 1.15;
break;
}
case (277/*o_null_idle*/): {
ms = 1.1;
break;
}
case (279/*o_freezer_idle*/): {
is = 1.5;
ms = 1.125;
break;
}
case (274/*o_hardy_idle*/): {
is = 1.6;
ms = 1.15;
break;
}
case (284/*o_whale_idle*/): {
is = 1.5;
ms = 1.125;
break;
}
case (63/*o_mega_plum_idle*/): {
is = 1.33;
ms = 1.15;
break;
}
case (285/*o_moms_hand_idle*/): {
is = 1.5;
break;
}
case (239/*o_mrShy_idle*/): {
ms = 1.1;
break;
}
case (127/*o_middle_horn_idle*/): {
is = 1.33;
ms = 1.15;
break;
}
case (291/*o_william_idle*/): {
is = 2;
ms = 1.1;
break;
}
default: {
break;
}
}
if ($t(((arg1 == "scale")))) { return ms; }
if ($t(((arg1 == "speed")))) { return is; }
}
};
// gml_GlobalScript_get_enemy_from_type.gml
$F.get_enemy_from_type = function(arg0){ const s0 = this;
{
var a = 0;
switch ((arg0)) {
case 0: {
a = (82/*o_gaper*/);
break;
}
case 1: {
a = (83/*o_fly*/);
break;
}
case 2: {
a = (84/*o_fatty*/);
break;
}
case 3: {
a = (85/*o_plum*/);
break;
}
case 4: {
a = (86/*o_trite*/);
break;
}
case 5: {
a = (87/*o_biter*/);
break;
}
case 6: {
a = (89/*o_gurgle*/);
break;
}
case 7: {
a = (88/*o_hardhead*/);
break;
}
case 8: {
a = (91/*o_mulliboom*/);
break;
}
case 9: {
a = (92/*o_squirt*/);
break;
}
case 10: {
a = (93/*o_stoner*/);
break;
}
case 11: {
a = (94/*o_null*/);
break;
}
case 12: {
a = (95/*o_freezer*/);
break;
}
case 13: {
a = (96/*o_hardy*/);
break;
}
case 14: {
a = (97/*o_whale*/);
break;
}
case 15: {
a = (98/*o_mega_plum*/);
break;
}
case 16: {
a = (99/*o_moms_hand*/);
break;
}
case 17: {
a = (100/*o_ragdoll*/);
break;
}
case 18: {
a = (102/*o_mrShy*/);
break;
}
case 19: {
a = (103/*o_middle_horn*/);
break;
}
case 20: {
a = (3/*o_william*/);
break;
}
default: {
a = 0;
break;
}
}
return a;
}
};
// gml_GlobalScript_get_music.gml
$F.get_music = function(arg0){ const s0 = this;
{
var a = (218/*mus_ch1*/);
switch (($G.level)) {
case 1: {

}
case 2: {

}
case 3: {

}
case 4: {
if ($t((arg0))) { a = (219/*mus_ch1_layer*/); } else { a = (218/*mus_ch1*/); }
break;
}
case 5: {

}
case 6: {

}
case 7: {

}
case 8: {
if ($t((arg0))) { a = (221/*mus_ch2_layer*/); } else { a = (220/*mus_ch2*/); }
break;
}
case 9: {

}
case 10: {

}
case 11: {

}
case 12: {
if ($t((arg0))) { a = (223/*mus_ch3_layer*/); } else { a = (222/*mus_ch3*/); }
break;
}
default: {
a = (218/*mus_ch1*/);
break;
}
}
return a;
}
};
// gml_GlobalScript_get_nearest_touch.gml
$F.get_nearest_touch = function(){ const s0 = this;
{
var dist = Infinity;
var index = (-(1));
for (var i = 0; (i <= 4); (i++)) {
var mx = $f.device_mouse_x.call(s0,i);
var my = $f.device_mouse_y.call(s0,i);
var dis = $f.distance_to_point.call(s0,mx,my);
if ($t(((dis < dist)))) {
dist = dis;
index = i;
}
}
return index;
}
};
// gml_GlobalScript_get_safe_lane.gml
$F.get_safe_lane = function(arg0){ const s0 = this;
{
var safest_lane = arg0;
var checkCrowd = 0;
for (s0.ii = 0; (s0.ii < 6); s0.ii += 1) {
var howCrowded = 0;
for (s0.jj = 0; (s0.jj < $f.instance_number.call(s0,(81/*o_enemy*/))); s0.jj += 1) {
var o = $f.instance_find.call(s0,(81/*o_enemy*/),s0.jj);
if ($t(((((o.y < ((((45 + ((s0.ii * 45))) + 40) + 8))) && (o.y > (((((45 + ((s0.ii * 45))) + 40)) - 8)))) && (!($t(o.boss))))))) { (howCrowded++); }
}
for (s0.jj = 0; (s0.jj < $f.instance_number.call(s0,(67/*o_tile*/))); s0.jj += 1) {
var o = $f.instance_find.call(s0,(67/*o_tile*/),s0.jj);
if ($t((((o.y < ((((45 + ((s0.ii * 45))) + 33) + 8))) && (o.y > (((((45 + ((s0.ii * 45))) + 33)) - 8))))))) { (howCrowded++); }
}
if ($t((((safest_lane == arg0) || (howCrowded < checkCrowd))))) {
safest_lane = s0.ii;
checkCrowd = howCrowded;
}
}
if ($t((($t(((($oi(15).totalwaves < 4) && ($G.bossLevel == "")))) || $t(((($F.charmed_enemies.call(s0,(-(1)),0) <= 2) && ($G.bossLevel != "")))))))) { return arg0; } else { return safest_lane; }
}
};
// gml_GlobalScript_get_shoot_style.gml
$F.get_shoot_style = function(arg0){ const s0 = this;
{
var a = false;
var checkside = 0;
if ($t(((s0.image_xscale > 0)))) { checkside = ($B.room_width - 16); } else { checkside = 180; }
var s = 0;
if ($t((s0.smart))) { s = 45; }
switch ((arg0)) {
case 2: {

}
case 7: {

}
case 8: {

}
case 13: {

}
case 17: {

}
case 19: {

}
case 22: {

}
case 25: {

}
case 38: {
$F.s_play.call(s0,$f.choose.call(s0,(83/*s_tear_shoot_1*/),(84/*s_tear_shoot_2*/)),0.9,1.1);
break;
}
case 6: {
$F.s_play.call(s0,(190/*s_baby_place*/),0.9,1.1);
break;
}
case 9: {
$F.s_play.call(s0,(85/*s_tear_snow*/),0.9,1.1);
break;
}
case 14: {
$F.s_play.call(s0,(86/*s_tear_psychic*/),0.9,1.1);
break;
}
case 16: {

}
case 40: {

}
case 41: {
$F.s_play.call(s0,$f.choose.call(s0,(88/*s_tear_spiderbaby1*/),(89/*s_tear_spiderbaby2*/),(90/*s_tear_spiderbaby3*/)),0.9,1.1);
break;
}
case 18: {
$F.s_play.call(s0,(93/*s_arc_bounce_start*/),1,1.3);
break;
}
case 27: {
$F.s_play.call(s0,(54/*s_flame*/),1,1.3);
break;
}
case 28: {
$F.s_play.call(s0,(97/*s_tear_fiery*/),1,1.3);
break;
}
case 30: {
$F.s_play.call(s0,(102/*s_tear_tornado*/),1,1.3);
break;
}
case 34: {
$F.s_play.call(s0,$f.choose.call(s0,(20/*s_fistuloid1*/),(21/*s_fistuloid2*/)),0.9,1.2);
break;
}
case 36: {
$F.s_play.call(s0,(104/*s_tear_boomerang*/),0.9,1.2);
break;
}
case 37: {
$F.s_play.call(s0,(22/*s_peeping*/),1.1,1.4);
break;
}
case 39: {
$F.s_play.call(s0,(106/*s_tear_fiend*/),0.9,1.1);
break;
}
case 43: {
$F.s_play.call(s0,(108/*s_tear_pluto*/),0.9,1.1);
break;
}
case 44: {
$F.s_play.call(s0,(0/*s_tear_keeper*/),0.9,1.1);
break;
}
default: {
a = 0;
break;
}
}
var last = $F.instance_last.call(s0,(4/*o_projectile*/));
switch ((arg0)) {
case 2: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,0,(-(20)));
break;
}
case 6: {
if ($t(((!($t(s0.flipped)))))) {
$F.shoot_tear.call(s0,90,(-(1)),4.25,s0.damage,1,(-(8)));
$F.shoot_tear.call(s0,0,(-(1)),4.75,s0.damage,1,(-(16)));
$F.shoot_tear.call(s0,180,(-(1)),4.75,s0.damage,1,(-(16)));
$F.shoot_tear.call(s0,270,(-(1)),4.25,s0.damage,1,(-(4)));
} else {
$F.shoot_tear.call(s0,45,(-(1)),4.5,s0.damage,1,(-(8)));
$F.shoot_tear.call(s0,135,(-(1)),4.5,s0.damage,1,(-(8)));
$F.shoot_tear.call(s0,215,(-(1)),4.5,s0.damage,1,(-(8)));
$F.shoot_tear.call(s0,315,(-(1)),4.5,s0.damage,1,(-(8)));
}
break;
}
case 7: {
$F.shoot_tear.call(s0,90,(90 - ((90 * s0.image_xscale))),4,s0.damage,1,(-(20)));
$F.shoot_tear.call(s0,270,(90 - ((90 * s0.image_xscale))),4,s0.damage,1,(-(20)));
break;
}
case 8: {
$F.shoot_tear.call(s0,(270 + ((43 * s0.image_xscale))),(-(1)),5.5,s0.damage,0,(-(20)));
$F.shoot_tear.call(s0,(90 - ((43 * s0.image_xscale))),(-(1)),5.5,s0.damage,0,(-(20)));
break;
}
case 9: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,2,(-(20)));
break;
}
case 14: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,3,(-(20)));
break;
}
case 16: {
s0.arc = $F.shoot_arc.call(s0,s0.x,s0.y,s0.x,((s0.y - 5) - s),checkside,((s0.y + 5) + s),(81/*o_enemy*/),1,true,true,(s0.damage + (((((s0.strong - 1)) * s0.damage) * 0.5))));
s0.arc.shiftX = s0.image_xscale;
s0.arc.sprite_index = (147/*s_web_ball*/);
if ($t(((s0.strong == 2)))) { s0.arc.sprite_index = (148/*s_web_ball_strong*/); }
break;
}
case 18: {
s0.arc = $F.shoot_arc.call(s0,s0.x,s0.y,s0.x,((s0.y - 5) - s),checkside,((s0.y + 5) + s),(81/*o_enemy*/),1,true,true,(s0.damage + (((((s0.strong - 1)) * s0.damage) * 0.5))));
s0.arc.bounces = (s0.strong * 2);
s0.arc.height = 90;
s0.arc.shiftX = s0.image_xscale;
s0.arc.sprite_index = (149/*s_gello_ball*/);
if ($t(((s0.strong == 2)))) { s0.arc.sprite_index = (150/*s_gello_ball_strong*/); }
break;
}
case 19: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,4,(-(20)));
break;
}
case 22: {
var target = $F.check_for_enemy.call(s0,s0.x,s0.y,(s0.x - 110),(s0.y - 115),(s0.x + 110),(s0.y + 95),2,true,s0.id);
var dir = (90 - ((90 * s0.image_xscale)));
if ($t(((target != (-(4)))))) {
dir = $f.point_direction.call(s0,s0.x,s0.y,target.x,target.y);
if ($t((((dir >= 90) && (dir < 270))))) { s0.image_xscale = (-(1)); } else { s0.image_xscale = 1; }
}
s0.sht = $F.shoot_tear.call(s0,dir,(-(1)),5,s0.damage,1,(-(20)));
s0.sht.canhitflyingfuckers = true;
break;
}
case 25: {

}
case 34: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,1,(-(17)));
break;
}
case 27: {
a = $F.instance_create.call(s0,(s0.x + ((45 * s0.image_xscale))),(s0.y - 17),(107/*flame_spawner*/));
a.mode = 2;
a.image_xscale = s0.image_xscale;
a.damage = (s0.damage * s0.strong);
a.smart = s0.smart;
break;
}
case 28: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),3.33,s0.damage,1,(-(20)));
break;
}
case 30: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),2.5,s0.damage,7,(-(20)));
break;
}
case 36: {
checkside = 0;
if ($t(((s0.image_xscale > 0)))) { checkside = ($B.room_width - 16); } else { checkside = 90; }
s = 0;
if ($t((s0.smart))) { s = 45; }
var target = $F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,((s0.y - 12) - s),checkside,((s0.y + 5) + s),1,false,s0.id);
var dir = (90 - ((90 * s0.image_xscale)));
if ($t(((target != (-(4)))))) { dir = $f.point_direction.call(s0,s0.x,s0.y,target.x,target.y); }
s0.sht = $F.shoot_tear.call(s0,dir,(-(1)),6,s0.damage,8,(-(20)));
break;
}
case 37: {
s0.arc = $F.shoot_arc.call(s0,s0.x,s0.y,90,45,($B.room_width - 16),($B.room_height - 45),(81/*o_enemy*/),2,true,true,(s0.damage + (((((s0.strong - 1)) * s0.damage) * 0.5))));
s0.arc.shiftX = s0.image_xscale;
s0.arc.sprite_index = (151/*s_blood_ball*/);
if ($t(((s0.strong == 2)))) { s0.arc.sprite_index = (152/*s_blood_ball_strong*/); }
break;
}
case 38: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,1,(-(12)));
break;
}
case 39: {
s0.arc = $F.shoot_arc.call(s0,s0.x,s0.y,s0.x,((s0.y - 5) - s),checkside,((s0.y + 5) + s),(81/*o_enemy*/),1,true,true,(s0.damage + (((((s0.strong - 1)) * s0.damage) * 0.5))));
s0.arc.shiftX = s0.image_xscale;
s0.arc.sprite_index = (153/*s_fiend_fireball*/);
if ($t(((s0.strong == 2)))) { s0.arc.sprite_index = (154/*s_fiend_fireball_strong*/); }
break;
}
case 40: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),5.5,s0.damage,9,(-(12)));
break;
}
case 41: {
s0.pp = $F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),5.5,s0.damage,1,(-(12)));
s0.pp.brainwormed = true;
break;
}
case 43: {
var orbit = (4 + $f.random.call(s0,2));
s0.plutoAngle = (-(s0.plutoAngle));
s0.pp = $F.shoot_tear.call(s0,0,(-(1)),(8 - ((5 * ((orbit / 8))))),s0.damage,0,(-(14)));
s0.pp.orbiting = orbit;
s0.pp.lifespan = (150 + $f.random.call(s0,50));
s0.pp.x += 8;
s0.pp.speed *= s0.plutoAngle;
s0.pp2 = $F.shoot_tear.call(s0,180,(-(1)),(8 - ((5 * ((orbit / 8))))),s0.damage,0,(-(14)));
s0.pp2.orbiting = orbit;
s0.pp2.lifespan = (150 + $f.random.call(s0,50));
s0.pp.x -= 8;
s0.pp2.speed *= s0.plutoAngle;
break;
}
case 44: {
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,0,(-(12)));
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4.66,s0.damage,0,(-(20)));
$F.shoot_tear.call(s0,(90 - ((90 * s0.image_xscale))),(-(1)),4,s0.damage,0,(-(28)));
break;
}
default: {
a = 0;
break;
}
}
if ($t((last))) {
for (const s1 of $with(s0, ((4/*o_projectile*/)))) {
if ($t((((s1.id < last) || ($f.variable_struct_get.call(s1,s1,"creator") != s1.id))))) { continue; }
s1.speed *= ((0.8 + $f.random.call(s1,0.2)));
}
}
return a;
}
};
// gml_GlobalScript_get_type_from_enemy.gml
$F.get_type_from_enemy = function(arg0){ const s0 = this;
{
var a = 0;
switch ((arg0)) {
case (82/*o_gaper*/): {
a = 0;
break;
}
case (83/*o_fly*/): {
a = 1;
break;
}
case (84/*o_fatty*/): {
a = 2;
break;
}
case (85/*o_plum*/): {
a = 3;
break;
}
case (86/*o_trite*/): {
a = 4;
break;
}
case (87/*o_biter*/): {
a = 5;
break;
}
case (89/*o_gurgle*/): {
a = 6;
break;
}
case (88/*o_hardhead*/): {
a = 7;
break;
}
case (91/*o_mulliboom*/): {
a = 8;
break;
}
case (92/*o_squirt*/): {
a = 9;
break;
}
case (93/*o_stoner*/): {
a = 10;
break;
}
case (94/*o_null*/): {
a = 11;
break;
}
case (95/*o_freezer*/): {
a = 12;
break;
}
case (96/*o_hardy*/): {
a = 13;
break;
}
case (97/*o_whale*/): {
a = 14;
break;
}
case (98/*o_mega_plum*/): {
a = 15;
break;
}
case (99/*o_moms_hand*/): {
a = 16;
break;
}
case (100/*o_ragdoll*/): {
a = 17;
break;
}
case (102/*o_mrShy*/): {
a = 18;
break;
}
case (103/*o_middle_horn*/): {
a = 19;
break;
}
case (3/*o_william*/): {
a = 20;
break;
}
default: {
a = 0;
break;
}
}
return a;
}
};
// gml_GlobalScript_get_wave_count.gml
$F.get_wave_count = function(arg0){ const s0 = this;
{
var a = 10;
switch ((arg0)) {
case 1: {
a = 10;
break;
}
case 2: {
a = 20;
break;
}
case 3: {
a = 30;
break;
}
case 5: {
a = 20;
break;
}
case 6: {
a = 30;
break;
}
case 7: {
a = 40;
break;
}
case 9: {
a = 30;
break;
}
case 10: {
a = 40;
break;
}
case 11: {
a = 50;
break;
}
default: {
a = 30;
break;
}
}
return (((a + ((10 * $F.check_item.call(s0,0,1)))) + ((10 * $F.check_curse.call(s0,2)))) + ((10 * $G.hardmode)));
}
};
// gml_GlobalScript_give_pill.gml
$F.give_pill = function(arg0,arg1,arg2){ const s0 = this;
{
s0.boop = 3;
s0.timer = 0;
s0.pilled = 60;
s0.smartpilled = false;
switch ((arg0)) {
case 1: {
s0.badpilled = true;
s0.goodpilled = false;
s0.powerpilled = false;
break;
}
case 2: {
s0.badpilled = false;
s0.goodpilled = true;
s0.powerpilled = false;
break;
}
case 3: {
s0.badpilled = false;
s0.goodpilled = true;
s0.powerpilled = true;
break;
}
default: {
s0.badpilled = true;
break;
}
}
if ($t(((!($t($f.audio_is_playing.call(s0,arg2))))))) { $F.s_play.call(s0,arg2,0.8,1.1); }
if ($t(((!($t($f.audio_is_playing.call(s0,arg1))))))) { $F.s_play.call(s0,arg1,1,1); }
$F.update_baby_speed.call(s0);
}
};
// gml_GlobalScript_give_pill_effects.gml
$F.give_pill_effects = function(arg0,arg1){ const s0 = this;
{
s0.pillname = $F.loc.call(s0,("pillName" + $f.string.call(s0,($f.abs.call(s0,arg0) - 1))));
if ($t(((arg0 == (-(1)))))) {
s0.hp = s0.maxhp;
if ($t(((s0.strong < 2)))) { s0.strong = 2; }
s0.extinguished = false;
$F.give_pill.call(s0,3,(181/*s_voice_powerpill*/),(180/*s_pill_powerful*/));
}
if ($t(((arg0 == (-(2)))))) {
if ($t(((s0.excited > (-(2)))))) { s0.excited -= 1; }
$F.give_pill.call(s0,1,(182/*s_voice_speeddown*/),(179/*s_pill_bad*/));
}
if ($t(((arg0 == (-(3)))))) {
if ($t(((s0.excited < 2)))) { s0.excited += 1; }
$F.give_pill.call(s0,2,(183/*s_voice_speedup*/),(178/*s_pill_good*/));
}
if ($t(((arg0 == (-(4)))))) {
s0.hp = s0.maxhp;
$F.give_pill.call(s0,2,(184/*s_voice_fullhealth*/),(178/*s_pill_good*/));
}
if ($t(((arg0 == (-(5)))))) {
if ($t(((s0.shoottype != (-(1)))))) {
if ($t((((s0.shoottype == 22) && (s0.image_xscale != 1))))) { s0.image_xscale = 1; }
s0.shoottype = $F.randomize_shoottype.call(s0,false);
if ($t(((s0.shoottype == 25)))) { $F.s_play.call(s0,(18/*s_baby_avel_ghost*/),0.8,1); }
}
s0.somethingWrong = true;
$F.give_pill.call(s0,1,(185/*s_voice_wrong*/),(179/*s_pill_bad*/));
}
if ($t(((arg0 == (-(6)))))) {
s0.shadowDefense = 400;
if ($t(((arg1 == 32)))) { $F.checkAchievement.call(s0,1016,true,false); }
$F.give_pill.call(s0,2,(186/*s_voice_percs*/),(178/*s_pill_good*/));
}
if ($t((($t($F.check_item.call(s0,0,15)) && $t($F.check_item.call(s0,1,3)))))) { s0.hp = s0.maxhp; }
}
};
// gml_GlobalScript_gn.gml
$F.gn = function(arg0){ const s0 = this;
{
return (arg0 * $G.gSpeedSmooth);
}
};
// gml_GlobalScript_gp.gml
$F.gp = function(arg0){ const s0 = this;
{
return $f.round.call(s0,(arg0 / $G.gSpeedSmooth));
}
};
// gml_GlobalScript_gridFix.gml
$F.gridFix = function(){ const s0 = this;
{
if ($t(((s0.x < (($B.room_width - 10)))))) { s0.y += ((((((((s0.actualY * 45)) + 39)) - s0.y)) * $F.gn.call(s0,0.1))); }
}
};
// gml_GlobalScript_hit_baby.gml
$F.hit_baby = function(arg0,arg1){ const s0 = this;
{
if ($t(((s0.pilled == 0)))) {
if ($t(((s0.shadowDefense > 0)))) {
$F.s_play.call(s0,(15/*s_baby_shield*/),0.7,1);
s0.shadowGlow = 2;
if ($t(((!($t(s0.invincible)))))) { s0.shadowDefense -= arg0; }
} else {
if ($t((($t($F.check_item.call(s0,0,17)) && (!($t(s0.invincible))))))) {
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t(((((s1.type == s0.type) && $t((($t((((s1.charge < s1.charge_max) && (!($t($F.check_item.call(s1,1,0))))))) || $t((((s1.charge < ((s1.charge_max * 2))) && $t($F.check_item.call(s1,1,0))))))))) && $t(s1.canBeCharged))))) {
if ($t((($t($F.check_item.call(s1,1,0)) && (s1.type < 1000))))) {
if ($t(((s1.charge < ((((s1.charge_max * 2)) - ((arg0 * 4)))))))) {
s1.charge += ((arg0 * 4));
} else {
$F.s_play.call(s1,(193/*s_beep*/),0.9,1);
s1.charge = (s1.charge_max * 2);
}
} else { if ($t(((s1.charge < ((s1.charge_max - ((arg0 * 4)))))))) {
s1.charge += ((arg0 * 4));
} else {
$F.s_play.call(s1,(193/*s_beep*/),0.9,1);
s1.charge = s1.charge_max;
} }
s1.charge_blink = 1;
}
}
}
if ($t(((arg1 != (-(1)))))) { $F.s_play.call(s0,arg1,0.7,0.9); }
s0.hittimer = 1.2;
if ($t(((!($t(s0.invincible)))))) { s0.hp -= arg0; }
}
}
}
};
// gml_GlobalScript_hit_enemy.gml
$F.hit_enemy = function(arg0,arg1,arg2){ const s0 = this;
{
if ($t((s0.canbeseen))) {
if ($t(((((arg2 == "hitFace") && (s0.faceArmor > 0)) && $t((($t((((((s0.scale * (-(s0.charmed)))) > 0) && ($X.other.x < s0.x)))) || $t((((((s0.scale * (-(s0.charmed)))) < 0) && ($X.other.x > s0.x))))))))))) {
$F.s_play.call(s0,$f.choose.call(s0,(73/*s_metal_hit1*/),(74/*s_metal_hit2*/),(75/*s_metal_hit3*/)),0.8,1.1);
s0.faceArmor -= arg0;
s0.armortimer = 1.4;
} else {
if ($t(((arg1 != (-(1)))))) { $F.s_play.call(s0,arg1,0.7,0.9); }
s0.hittimer = 1;
s0.hp -= arg0;
}
}
}
};
$F.freeze_enemy = function(arg0,arg1){ const s0 = this;
{
for (const s1 of $with(s0, (arg0))) {
if ($t((($t(s1.flying) && (arg1 > 6))))) { arg1 = 6; }
s1.frozen = $f.max.call(s1,s1.frozen,arg1);
}
}
};
$F.push_enemy = function(arg0,arg1,arg2){ const s0 = this;
{
for (const s1 of $with(s0, (arg0))) {
s1.pushed = $f.max.call(s1,s1.pushed,arg1);
s1.pusheddir = arg2;
}
}
};
// gml_GlobalScript_hit_tile.gml
$F.hit_tile = function(arg0,arg1){ const s0 = this;
{
if ($t(((!($t(s0.dead)))))) {
if ($t(((arg1 != (-(1)))))) { $F.s_play.call(s0,arg1,0.7,1); }
s0.hittimer = 1;
s0.hp -= arg0;
}
}
};
// gml_GlobalScript_ignite.gml
$F.ignite = function(arg0){ const s0 = this;
{
var fireSprite = (197/*s_flameburst*/);
if ($t(($X.other.blueFire))) { fireSprite = (198/*s_flameburst_blue*/); }
var fireBlend = $X.other.image_blend;
if ($t(($X.other.negative))) { fireBlend = 0; }
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (81/*o_enemy*/))))) { s0.frozen = 0; }
if ($t(((s0.object_index == (91/*o_mulliboom*/))))) { s0.defused = false; }
if ($t(((s0.object_index == (3/*o_william*/))))) {
if ($t(((s0.sprite_index == (339/*o_william_defused*/))))) { s0.sprite_index = (291/*o_william_idle*/); }
if ($t((($t($X.other.blueFire) && (s0.sprite_index != (178/*o_william_blue*/)))))) { s0.sprite_index = (178/*o_william_blue*/); }
}
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = fireSprite;
s0.a.image_speed = $F.gn.call(s0,0.425);
s0.a.image_xscale = 1.33;
s0.a.image_blend = fireBlend;
if ($t(((s0.sprite_index == (304/*s_poop_blizzard*/))))) {
s0.p = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.p.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,$f.choose.call(s0,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.66,1);
s0.sprite_index = (302/*s_poop*/);
s0.maxhp = 100;
s0.hp = $f.round.call(s0,(s0.hp * 0.25));
}
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((((((($f.point_distance.call(s1,s1.x,s1.y,s0.x,s0.y) < 40) && (s1.id != s0.id)) && (s1.hp > 0)) && $t(s1.canbeseen)) && (s1.x < $B.room_width)) && (s1.charmed == (-(1))))))) {
s1.frozen = 0;
if ($t(((s1.object_index == (91/*o_mulliboom*/))))) { s1.defused = false; }
s1.a = $F.instance_create.call(s1,s1.x,s1.y,(105/*explosion*/));
s1.a.sprite_index = fireSprite;
s1.a.image_speed = $F.gn.call(s1,0.425);
s1.a.image_yscale = 0.99;
s1.a.image_yscale = 0.66;
s1.a.image_blend = fireBlend;
s1.hittimer = 0.8;
if ($t(((!($t(s1.immunedToFire)))))) {
if ($t(((s1.hp <= ((arg0 / 2)))))) { s1.killedbyexplosion = true; }
s1.hp -= ((arg0 / 2));
}
}
}
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (81/*o_enemy*/))))) {
if ($t(((s0.hp <= arg0)))) { s0.killedbyexplosion = true; }
}
}
};
// gml_GlobalScript_instance_create.gml
$F.instance_create = function(arg0,arg1,arg2){ const s0 = this;
{
var myDepth = $F.object_get_depth.call(s0,arg2);
return $f.instance_create_depth.call(s0,arg0,arg1,myDepth,arg2);
}
};
// gml_GlobalScript_instance_explode.gml
$F.instance_explode = function(arg0,arg1,arg2,arg3,arg4){ const s0 = this;
{
s0.explodedEnemies = 0;
$G.shake = 6;
$oi(15).winalpha = 1;
var xx = ((($f.floor.call(s0,(s0.x / 45)) * 45)) + 22);
var yy = ((($f.floor.call(s0,(s0.y / 45)) * 45)) + 22);
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (186/*s_explosion*/);
s0.a.image_xscale = 1.5;
s0.a.image_yscale = 1.5;
s0.a.image_speed = 0.33;
s0.b = $F.instance_create.call(s0,s0.x,(s0.y - 4),(111/*blood*/));
s0.b.sprite_index = (318/*s_explosion_mark*/);
s0.b.image_xscale = 1;
s0.b.image_yscale = 1;
s0.b.depth = 500;
s0.b.image_index = $f.irandom.call(s0,3);
s0.b.timer = (-(500));
$F.s_play.call(s0,arguments[4],0.8,1);
if ($t((arguments[0]))) {
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t((((((s1.x < ((xx + 66))) && (s1.x > ((xx - 66)))) && (s1.y < ((yy + 66)))) && (s1.y > ((yy - 66))))))) {
if ($t(((s1.shadowDefense > 0)))) { s1.shadowDefense = 0; } else { s1.hp -= 2000; }
}
}
}
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((((($t((($t((((!($t(arguments[1]))) && (s1.charmed == 1)))) || $t((($t(arguments[1]) && (s1.charmed == (-(1))))))))) && (s1.x < ((xx + 66)))) && (s1.x > ((xx - 66)))) && (s1.y < ((yy + 66)))) && (s1.y > ((yy - 66)))) && $t((($t(((((s1.y < ((s0.y + 8))) && (s1.y > ((s0.y - 8)))) && $t(arguments[3])))) || (!($t(arguments[3])))))))))) {
if ($t((s1.toughtokill))) {
if ($t((s1.boss))) {
s1.hittimer = 1;
s1.hp -= ((s1.maxhp / 10));
} else { if ($t(((s1.hp > ((s1.maxhp / 2)))))) {
s1.hittimer = 1;
s1.hp -= ((s1.maxhp / 2));
} else {
s1.killedbyexplosion = true;
s1.hp -= 2000;
if ($t(((s1.charmed == (-(1)))))) { s0.explodedEnemies += 1; }
} }
} else {
s1.killedbyexplosion = true;
s1.hp -= 2000;
if ($t(((s1.charmed == (-(1)))))) { s0.explodedEnemies += 1; }
}
}
}
if ($t((arguments[2]))) {
for (const s1 of $with(s0, ((67/*o_tile*/)))) {
if ($t((((((s1.x < ((xx + 66))) && (s1.x > ((xx - 66)))) && (s1.y < ((yy + 66)))) && (s1.y > ((yy - 66))))))) { s1.hp -= 2000; }
}
}
if ($t(((s0.explodedEnemies >= 10)))) { $F.checkAchievement.call(s0,26,true,false); }
}
};
// gml_GlobalScript_instance_fart.gml
$F.instance_fart = function(arg0,arg1,arg2){ const s0 = this;
{
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1.05);
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (189/*s_pushing_fard*/);
if ($t(((arg1 > 0)))) { s0.a.sprite_index = (188/*s_farding*/); }
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((($f.distance_to_object.call(s1,s0) < 45)))) {
if ($t((((((($t((($t((((!($t(arg0))) && (!($t(s1.toughtopush)))))) || $t(arg0)))) && (s1.pushed == 0)) && (s1.teleporting <= 0)) && (!($t(s1.boss)))) && $t(s1.canbepushed)) && $t((($t((((($t(arg2) && (((s1.x + 25)) > s0.x)) && (s1.y < ((s0.y + 5)))) && (s1.y > ((s0.y - 5)))))) || (!($t(arg2)))))))))) {
if ($t(((s1.y < 100)))) {
if ($t(((s0.y < 100)))) {
s1.pusheddir = 270;
s1.pushed = 1;
}
} else { if ($t(((s1.y > (($B.room_height - 75)))))) {
if ($t(((s0.y > (($B.room_height - 75)))))) {
s1.pusheddir = 90;
s1.pushed = 1;
}
} else { if ($t((((s1.y < s0.y) && (!($t(arg2))))))) {
s1.pusheddir = 90;
s1.pushed = 1;
} else { if ($t((((s1.y > s0.y) && (!($t(arg2))))))) {
s1.pusheddir = 270;
s1.pushed = 1;
} else { if ($t((($f.random.call(s1,4) < 2)))) {
if ($t(((s1.x < s0.x)))) { s1.pusheddir = 90; } else { s1.pusheddir = 270; }
s1.pushed = 1;
} else {
if ($t(((s1.x < s0.x)))) { s1.pusheddir = 270; } else { s1.pusheddir = 90; }
s1.pushed = 1;
} } } } }
}
if ($t(((((arg1 > 0) && (s1.charmed == (-(1)))) && (!($t(s1.immunedToGases))))))) {
$F.set_poison.call(s1,5);
s1.hittimer = 0.8;
s1.hp -= arg1;
}
}
}
}
};
// gml_GlobalScript_instance_fart_frozen.gml
$F.instance_fart_frozen = function(arg0,arg1,arg2){ const s0 = this;
{
$G.shake = 6;
$oi(15).winalpha = 1;
s0.a = $F.instance_create.call(s0,arg1,arg2,(105/*explosion*/));
s0.a.sprite_index = (191/*s_frozen_fard*/);
s0.a.image_xscale = 1;
s0.a.image_yscale = 1.33;
s0.a.image_speed = 0.425;
$F.s_play.call(s0,(19/*s_frozen_explosion*/),1,1.15);
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t(((((s1.hp > 0) && (!($t(s1.invincible)))) && $t(s1.canbeseen))))) {
if ($t((($t(((($f.distance_to_object.call(s1,s0) < 50) && (arg0 == 0)))) || $t(((((s1.x > ((arg1 - 66))) && (s1.x < ((arg1 + 66)))) && (arg0 == 1)))))))) {
if ($t(((((!($t(s1.immunedToFrozen))) && $t((((!($t(s1.immunedToFiery))) || $t((($t(s1.immunedToFiery) && $t(s1.extinguished)))))))) && (s1.shadowDefense == 0))))) { $F.baby_freeze.call(s1,(-(1)),60); }
}
if ($t(((($t(((($f.distance_to_object.call(s1,s0) < 50) && (arg0 == 0)))) || $t(((((s1.x > ((arg1 - 66))) && (s1.x < ((arg1 + 66)))) && (arg0 == 1))))) || (arg0 == 2))))) { $F.baby_extinguish.call(s1); }
}
}
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((($t(((($t(((($f.distance_to_object.call(s1,s0) < 50) && (arg0 == 0)))) || $t(((((s1.x > ((arg1 - 66))) && (s1.x < ((arg1 + 66)))) && (arg0 == 1))))) || (arg0 == 2)))) && (s1.charmed == (-(1))))))) {
if ($t(((!($t(s1.immunedToFrozen)))))) {
if ($t(((!($t(s1.flying)))))) { s1.frozen = 10; } else { s1.frozen = 6; }
s1.hittimer = 1;
}
}
}
for (const s1 of $with(s0, ((68/*o_poop*/)))) {
if ($t((($t(((($t(((($f.distance_to_object.call(s1,s0) < 50) && (arg0 == 0)))) || $t(((((s1.x > ((arg1 - 66))) && (s1.x < ((arg1 + 66)))) && (arg0 == 1))))) || (arg0 == 2)))) && (s1.sprite_index == (302/*s_poop*/)))))) {
s1.sprite_index = (304/*s_poop_blizzard*/);
s1.maxhp = 400;
s1.hp = $f.round.call(s1,(s1.hp * 4));
}
}
}
};
// gml_GlobalScript_instance_target.gml
$F.instance_target = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7,arg8,arg9,arg10){ const s0 = this;
{
var enemy = (-(4));
var checkdist = (-(1));
var checkclosest = (-(1));
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,arguments[6])); s0.ii += 1) {
var o = $f.instance_find.call(s0,arguments[6],s0.ii);
var d = $f.point_distance.call(s0,arguments[0],arguments[1],o.x,o.y);
var closest = ($B.room_width - o.x);
if ($t(((o != arguments[10])))) {
if ($t(((($t((((((enemy == (-(4))) || $t((((closest > checkclosest) && (arguments[7] == 2))))) || $t((((d < checkdist) && (arguments[7] == 1))))) || $t((((d > checkdist) && (arguments[7] == 0))))))) && $t((((($t((((((((arguments[6] == (81/*o_enemy*/)) && $t(o.canbeseen)) && (o.teleporting <= 0)) && $t((($t(arguments[9]) || $t((((!($t(o.fliesabovebabies))) && (!($t(arguments[9])))))))))) && (o.charmed == (-(1)))) && (o.hp > 0)))) || $t(((((arguments[6] == (67/*o_tile*/)) && (!($t(o.dead)))) && (o.hp > 0))))) || $t((((arguments[6] == (17/*o_spot*/)) && (!($t(o.minecart))))))) || $t(((((arguments[6] == (23/*o_baby*/)) && $t(o.canbeseen)) && (o.hp > 0)))))))) && $t(((($t((($t($f.collision_rectangle.call(s0,arguments[2],arguments[3],arguments[4],arguments[5],o,false,true)) && $t(arguments[8])))) || $t((($t($f.collision_line.call(s0,arguments[2],arguments[3],arguments[4],arguments[5],o,false,true)) && (!($t(arguments[8]))))))) || (arguments[8] == 2)))))))) {
enemy = o;
checkdist = d;
checkclosest = closest;
}
}
}
return enemy;
}
};
// gml_GlobalScript_instance_target_forenemy.gml
$F.instance_target_forenemy = function(arg0,arg1,arg2,arg3,arg4,arg5){ const s0 = this;
{
var baby = (-(4));
var checkdist = (-(1));
var ii = 0;
var inst = s0.id;
var charm = s0.charmed;
if ($t(((charm == 1)))) { arg4 = true; }
var _x = s0.x;
var _y = s0.y;
if ($t(((charm == (-(1)))))) {
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t(((!($t(s1.canbeseen)))))) { continue; }
var d = $f.point_distance.call(s1,_x,_y,s1.x,s1.y);
if ($t((($t((((baby == (-(4))) || ($t(arg5) ? ((d < checkdist)) : ((d > checkdist)))))) && $t($F.collision_rectangle_rel.call(s1,inst,arg0,arg1,arg2,arg3,s1.id)))))) {
checkdist = d;
baby = s1.id;
}
}
}
if ($t(((!($t(baby)))))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((((s1.charmed == charm) || $t(s1.fliesabovebabies)) || $t(s1.pushed)) || (!($t(s1.canbeseen))))))) { continue; }
var d = $f.point_distance.call(s1,_x,_y,s1.x,s1.y);
if ($t((($t((((baby == (-(4))) || ($t(arg5) ? ((d < checkdist)) : ((d > checkdist)))))) && $t($F.collision_rectangle_rel.call(s1,inst,arg0,arg1,arg2,arg3,s1.id)))))) {
checkdist = d;
baby = s1.id;
}
}
}
if ($t((((!($t(baby))) && $t(arg4))))) {
for (const s1 of $with(s0, ((67/*o_tile*/)))) {
if ($t((($t(s1.dead) || (s1.hp <= 0))))) { continue; }
var d = $f.point_distance.call(s1,_x,_y,s1.x,s1.y);
if ($t((($t((((baby == (-(4))) || ($t(arg5) ? ((d < checkdist)) : ((d > checkdist)))))) && $t($F.collision_rectangle_rel.call(s1,inst,arg0,arg1,arg2,arg3,s1.id)))))) {
checkdist = d;
baby = s1.id;
}
}
}
return baby;
}
};
$F.collision_rectangle_rel = function(arg0,arg1,arg2,arg3,arg4,arg5){ const s0 = this;
{
for (const s1 of $with(s0, (arg0))) { return $f.collision_rectangle.call(s1,arg1,arg2,arg3,arg4,arg5,false,true); }
}
};
// gml_GlobalScript_instances_in_rectangle.gml
$F.instances_in_rectangle = function(arg0,arg1,arg2,arg3,arg4){ const s0 = this;
{
if ($t((($G.instrectlist == (-(1)))))) { return undefined; }
$f.ds_list_clear.call(s0,$G.instrectlist);
$f.collision_rectangle_list.call(s0,arg0,arg1,arg2,arg3,arg4,0,1,$G.instrectlist,1);
return $G.instrectlist;
}
};
$INIT.push(function(){ const s0 = $G;
$G.instrectlist = (-(1));
});
// gml_GlobalScript_interpolate.gml
$F.interpolate = function(arg0){ const s0 = this;
{
if ($t(((arg0 == 0)))) { return 0; } else { if ($t(((arg0 == 1)))) { return 1; } else { return ((((-($f.power.call(s0,(arg0 - 0.5),2))) * 4)) + 1); } }
}
};
// gml_GlobalScript_inventory_item_add.gml
$F.inventory_item_add = function(arg0,arg1){ const s0 = this;
{
if ($t(($F.check_item.call(s0,arg0,arg1)))) { return; }
if ($t(((arg0 != (-(1)))))) { $f.ds_list_add.call(s0,($t(arg0) ? $oi(15).myitemsTier2 : $oi(15).myitemsTier1),arg1); }
$F.check_item_special.call(s0,arg0,arg1);
$F.unlock_item_desc.call(s0,arg0,arg1);
}
};
// gml_GlobalScript_isDefensiveBaby.gml
$F.isDefensiveBaby = function(arg0){ const s0 = this;
{
switch ((arg0)) {
case 4: {

}
case 23: {

}
case 26: {

}
case 35: {

}
case 42: {
return true;
}
default: {
return false;
}
}
}
};
// gml_GlobalScript_isInstantBaby.gml
$F.isInstantBaby = function(arg0){ const s0 = this;
{
switch ((arg0)) {
case 5: {

}
case 11: {

}
case 31: {
return true;
}
default: {
return false;
}
}
}
};
// gml_GlobalScript_isProductiveBaby.gml
$F.isProductiveBaby = function(arg0){ const s0 = this;
{
switch ((arg0)) {
case 3: {

}
case 33: {

}
case 45: {

}
case 46: {
return true;
}
default: {
return false;
}
}
}
};
// gml_GlobalScript_isShootingBaby.gml
$F.isShootingBaby = function(arg0,arg1){ const s0 = this;
{
if ($t(((!($t(s0.stable)))))) { return; }
if ($t(((s0.timer < s0.shootspeed)))) {
if ($t((((s0.timer < ((s0.shootspeed - 10))) || $t((((s0.timer >= ((s0.shootspeed - 10))) && $t(s0.danger)))))))) { s0.timer += $F.gn.call(s0,1); }
if ($t(((s0.image_index > ((arg0 + 0.5)))))) { s0.image_index = 0; }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
s0.attacked = false;
return;
}
var shoot_frame = (arg0 + 1);
s0.image_speed = $F.gn.call(s0,(0.15 + $F.boost.call(s0,0.03)));
if ($t(((s0.image_index < shoot_frame)))) { s0.image_index = shoot_frame; }
s0.timer += $F.gn.call(s0,1);
if ($t((((s0.timer >= ((s0.shootspeed + 5))) && (!($t(s0.attacked))))))) {
if ($t(((s0.object_index == (39/*o_baby_RainbowBaby*/))))) {
s0.shoottype = $F.randomize_shoottype.call(s0,true);
if ($t(((s0.shoottype == 25)))) { $F.s_play.call(s0,(18/*s_baby_avel_ghost*/),0.8,1); }
}
if ($t(((s0.object_index == (35/*o_baby_MongoBaby*/))))) { $F.get_shoot_style.call(s0,s0.shoottypeBack); } else { $F.get_shoot_style.call(s0,s0.shoottype); }
if ($t(((s0.object_index == (58/*o_baby_PsychicBaby*/))))) { s0.boop = 2; }
if ($t((((s0.object_index == (64/*o_baby_BrainWorm*/)) || (s0.object_index == (66/*o_baby_Pluto*/)))))) { s0.boop = 1; }
s0.attacked = true;
}
if ($t(((((s0.image_index >= ((arg1 + 0.5))) && $t(s0.attacked)) && (!($t($f.instance_exists.call(s0,s0.myBoomerang)))))))) {
if ($t(((s0.object_index == (58/*o_baby_PsychicBaby*/))))) { s0.boop = 2; }
$F.update_shootspeed.call(s0);
}
if ($t(((($t($f.instance_exists.call(s0,s0.myBoomerang)) && $t($F.instance_is.call(s0,s0,(58/*o_baby_PsychicBaby*/)))) && (s0.image_index > ((arg0 + 3.5))))))) { s0.image_index = shoot_frame; }
}
};
// gml_GlobalScript_item_tier_price.gml
$F.item_tier_price = function(arg0){ const s0 = this;
{
if ($t((((arg0 == 1) || (arg0 == (-(1))))))) { return 99; }
return 33;
}
};
// gml_GlobalScript_level_grid.gml
$F.lgrid_x = function(arg0 = this.x){ const s0 = this;
{
return $f.round.call(s0,(((arg0 - 180)) / 45));
}
};
$F.lgrid_y = function(arg0 = this.y){ const s0 = this;
{
return $f.round.call(s0,(((arg0 - 45)) / 45));
}
};
// gml_GlobalScript_load_data.gml
$F.load_data = function(arg0,arg1){ const s0 = this;
{
$F.json_open.call(s0,$G.currentSaveFile);
return $F.json_read.call(s0,arg0,arg1);
}
};
// gml_GlobalScript_load_data_global.gml
$F.load_data_global = function(arg0,arg1 = undefined){ const s0 = this;
{
$F.json_open.call(s0,"iruleGlobal.dat");
var res = $F.json_read.call(s0,arg0);
if ($t((((res == undefined) && (arg1 != undefined))))) {
$F.json_write.call(s0,arg0,arg1);
res = arg1;
}
$F.json_close.call(s0);
return (res ?? arg1);
}
};
// gml_GlobalScript_load_data_specific.gml
$F.load_data_specific = function(arg0,arg1,arg2){ const s0 = this;
{
$F.json_open.call(s0,arg2);
var val = $F.json_read.call(s0,arg0,arg1);
if ($t((($t($F.__is_undefined_override.call(s0,val)) && (!($t($F.__is_undefined_override.call(s0,arg1)))))))) { val = $F.json_write.call(s0,arg0,arg1); }
return (val ?? arg1);
}
};
// gml_GlobalScript_load_progress.gml
$F.load_progress = function(arg0,arg1 = false){ const s0 = this;
{
var otherUnlocked = 0;
var item1DescriptionsUnlocked = 0;
var item2DescriptionsUnlocked = 0;
var itemActiveDescriptionsUnlocked = 0;
var baberDescriptionsUnlocked = 0;
var enemyDescriptionsUnlocked = 0;
var sS = (("irule" + $f.string.call(s0,arg0)) + ".dat");
s0.loopRecord = $F.load_data_specific.call(s0,"loopRecord",0,sS);
$G.brokenSorbet = $F.load_data_specific.call(s0,"brokenSorbet",0,sS);
$G.killedEnemies = $F.load_data_specific.call(s0,"killedEnemies",0,sS);
$G.deaths = $F.load_data_specific.call(s0,"deaths",0,sS);
$G.usedPills = $F.load_data_specific.call(s0,"usedPills",0,sS);
for (var i = 6; (i < $G.ingameBabies); i += 1) {
(s0.unlockedbabydescription ??= [])[i] = $F.load_data_specific.call(s0,("unlockedbabydescription" + $f.string.call(s0,i)),false,sS);
if ($t((s0.unlockedbabydescription[i]))) { baberDescriptionsUnlocked += 1; }
}
for (var i = 0; (i < 2); i += 1) { (s0.unlockedenemydescription ??= [])[i] = true; }
for (var i = 2; (i < $G.ingameMonsters); i += 1) {
(s0.unlockedenemydescription ??= [])[i] = $F.load_data_specific.call(s0,("unlockedenemydescription" + $f.string.call(s0,i)),false,sS);
if ($t((s0.unlockedenemydescription[i]))) { enemyDescriptionsUnlocked += 1; }
}
s0.enemykillcount = $f.array_create.call(s0,$G.ingameMonsters,0);
for (var i = 0; (i < $G.ingameMonsters); i += 1) { (s0.enemykillcount ??= [])[i] = ($F.load_data_specific.call(s0,("enemykillcount" + $f.string.call(s0,i)),false,sS) ?? 0); }
for (var i = 0; (i < $G.ingameItems1); i += 1) {
(s0.unlockeditem1description ??= [])[i] = $F.load_data_specific.call(s0,("unlockeditem1description" + $f.string.call(s0,i)),false,sS);
if ($t((s0.unlockeditem1description[i]))) { item1DescriptionsUnlocked += 1; }
}
for (var i = 0; (i < $G.ingameItems2); i += 1) {
(s0.unlockeditem2description ??= [])[i] = $F.load_data_specific.call(s0,("unlockeditem2description" + $f.string.call(s0,i)),false,sS);
if ($t((s0.unlockeditem2description[i]))) { item2DescriptionsUnlocked += 1; }
}
for (var i = 0; (i < $G.ingameActives); i += 1) {
(s0.unlockeditemActivedescription ??= [])[i] = $F.load_data_specific.call(s0,("unlockeditemActivedescription" + $f.string.call(s0,i)),false,sS);
if ($t((s0.unlockeditemActivedescription[i]))) { itemActiveDescriptionsUnlocked += 1; }
}
(s0.achievementUnlocked ??= [])[arg0] = 0;
(s0.completeChallenges ??= [])[arg0] = 0;
for (var uns = 0; (uns < ((($G.ingameBabyUnlocks + $G.ingameItem1Unlocks) + $G.ingameItem2Unlocks))); (uns++)) {
var n = $F.checkAchievementNumber.call(s0,uns);
if ($t(((n < 1000)))) {
(s0.unlockedbaby ??= [])[n] = $F.load_data_specific.call(s0,("unlockedbaby" + $f.string.call(s0,n)),false,sS);
if ($t((s0.unlockedbaby[n]))) { (s0.achievementUnlocked ??= [])[arg0] += 1; }
}
if ($t((((n >= 1000) && (n < 10000))))) {
(s0.unlockedItem1 ??= [])[(n - 1000)] = $F.load_data_specific.call(s0,("unlockedItem1_" + $f.string.call(s0,(n - 1000))),false,sS);
if ($t((s0.unlockedItem1[(n - 1000)]))) { (s0.achievementUnlocked ??= [])[arg0] += 1; }
}
if ($t(((n >= 10000)))) {
(s0.unlockedItem2 ??= [])[(n - 10000)] = $F.load_data_specific.call(s0,("unlockedItem2_" + $f.string.call(s0,(n - 10000))),false,sS);
if ($t((s0.unlockedItem2[(n - 10000)]))) { (s0.achievementUnlocked ??= [])[arg0] += 1; }
}
}
(s0.hardmodeUnlocked ??= [])[arg0] = $F.load_data_specific.call(s0,"hardmodeUnlocked",false,sS);
(s0.challengesUnlocked ??= [])[arg0] = $F.load_data_specific.call(s0,"challengesUnlocked",false,sS);
if ($t((s0.hardmodeUnlocked[arg0]))) { otherUnlocked += 1; }
if ($t((s0.challengesUnlocked[arg0]))) { otherUnlocked += 1; }
for (var i = 1; (i < (($G.ingameChallenges + 1))); i += 1) {
(s0.challengeCompleted ??= [])[i] = $F.load_data_specific.call(s0,("challengeCompleted" + $f.string.call(s0,i)),false,sS);
if ($t((s0.challengeCompleted[i]))) { (s0.completeChallenges ??= [])[arg0] += 1; }
}
(s0.calculatedBabies ??= [])[arg0] = baberDescriptionsUnlocked;
(s0.calculatedMonsters ??= [])[arg0] = enemyDescriptionsUnlocked;
(s0.calculatedItems ??= [])[arg0] = ((item1DescriptionsUnlocked + item2DescriptionsUnlocked) + itemActiveDescriptionsUnlocked);
(s0.calculatedProgress ??= [])[arg0] = $f.round.call(s0,(((((((((otherUnlocked + s0.achievementUnlocked[arg0]) + s0.completeChallenges[arg0]) + s0.calculatedBabies[arg0]) + s0.calculatedMonsters[arg0]) + s0.calculatedItems[arg0])) / s0.overallUnlocks)) * 100));
if ($t((arg1))) {
$G.savedLevel = 0;
$G.savedLoop = 0;
if ($t(($f.file_exists.call(s0,$G.currentRunFile)))) {
$F.json_open.call(s0,$G.currentRunFile);
$G.savedLevel = $F.json_read.call(s0,"level",0);
$G.savedLoop = $F.json_read.call(s0,"loop",1);
$F.json_close.call(s0);
}
$G.currentRunFile = (("irule" + $f.string.call(s0,$G.fState)) + "Run.dat");
if ($t(($f.instance_exists.call(s0,(59/*o_options*/))))) {
for (const s1 of $with(s0, ((59/*o_options*/)))) {
var _category = s1.category;
$f.event_perform.call(s1,(0),0);
s1.category = _category;
}
}
}
}
};
// gml_GlobalScript_load_run.gml
$F.load_run = function(){ const s0 = this;
{
if ($t(($f.file_exists.call(s0,$G.currentRunFile)))) {
$F.json_open.call(s0,$G.currentRunFile);
$G.seed = $F.json_read.call(s0,"seed",$f.randomize.call(s0));
$G.level = $F.json_read.call(s0,"level",0);
$G.loop = $F.json_read.call(s0,"loop",0);
$f.random_set_seed.call(s0,$G.seed);
$f.ds_list_clear.call(s0,$oi(15).availablebabies);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"availablebabiesCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).availablebabies,$F.json_read.call(s0,("availablebabies" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).myitemsTier1);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"myitemsTier1Count",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).myitemsTier1,$F.json_read.call(s0,("myitemsTier1_" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).myitemsTier2);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"myitemsTier2Count",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).myitemsTier2,$F.json_read.call(s0,("myitemsTier2_" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).myitemsActive);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"myitemsActiveCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).myitemsActive,$F.json_read.call(s0,("myitemsActive_" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).possiblebabies);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"possiblebabiesCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).possiblebabies,$F.json_read.call(s0,("possiblebabies" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).possibleitemsTier1);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"possibleitemsTier1Count",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).possibleitemsTier1,$F.json_read.call(s0,("possibleitemsTier1_" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).possibleitemsTier2);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"possibleitemsTier2Count",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).possibleitemsTier2,$F.json_read.call(s0,("possibleitemsTier2_" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).possibleitemsActive);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"possibleitemsActiveCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).possibleitemsActive,$F.json_read.call(s0,("possibleitemsActive_" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).randompills);
for (s0.i = 0; (s0.i < $G.ingamePills); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).randompills,$F.json_read.call(s0,("randompills" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).mypills);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"mypillsCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).mypills,$F.json_read.call(s0,("mypills" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).possiblecurses);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"possiblecursesCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).possiblecurses,$F.json_read.call(s0,("possiblecurses" + $f.string.call(s0,s0.i)),0)); }
$f.ds_list_clear.call(s0,$oi(15).mycurses);
for (s0.i = 0; (s0.i < $F.json_read.call(s0,"mycursesCount",0)); (s0.i++)) { $f.ds_list_add.call(s0,$oi(15).mycurses,$F.json_read.call(s0,("mycurses" + $f.string.call(s0,s0.i)),0)); }
$G.blackCandle = $F.json_read.call(s0,"blackCandle",0);
$G.currentActive = $F.json_read.call(s0,"currentActive",0);
$G.money = $F.json_read.call(s0,"money",0);
$G.gameMode = ($F.json_read.call(s0,"gameMode",0) - 3);
$G.babyInTheMysteryGift = $F.json_read.call(s0,"babyInTheMysteryGift",0);
$G.friendBalled = $F.json_read.call(s0,"friendBalled",(-(1)));
$G.friendBalledSprite = $F.json_read.call(s0,"friendBalledSprite",(-(1)));
$G.babyPacked = $F.json_read.call(s0,"babyPacked",(-(1)));
$G.babyPackedhp = $F.json_read.call(s0,"babyPackedhp",(-(1)));
$G.babyPackedSmart = $F.json_read.call(s0,"babyPackedSmart",(-(1)));
$G.babyPackedShadowShield = $F.json_read.call(s0,"babyPackedShadowShield",(-(1)));
$G.babyPackedExcited = $F.json_read.call(s0,"babyPackedExcited",(-(1)));
$G.babyPackedStrong = $F.json_read.call(s0,"babyPackedStrong",(-(1)));
$G.babyPackedExtinguished = $F.json_read.call(s0,"babyPackedExtinguished",(-(1)));
$G.babyPackedShootType = $F.json_read.call(s0,"babyPackedShootType",(-(1)));
$G.dropper = $F.json_read.call(s0,"dropper",(-(1)));
$G.pokeGo = $F.json_read.call(s0,"pokeGo",(-(1)));
$oi(15).babyUsedLast = $F.json_read.call(s0,"babyUsedLast",[]);
for (s0.i = 0; (s0.i < 6); s0.i += 1) { ($oi(15).charger_alive ??= [])[s0.i] = $F.json_read.call(s0,("charger_alive" + $f.string.call(s0,s0.i)),1); }
for (s0.i = 0; (s0.i < $G.ingamePills); s0.i += 1) { ($oi(15).revealedpill ??= [])[s0.i] = $F.json_read.call(s0,("revealedpill" + $f.string.call(s0,s0.i)),1); }
$G.chargerToken = $F.json_read.call(s0,"chargerToken",0);
$G.noChads = $F.json_read.call(s0,"noChads",true);
$G.noChargersLost = $F.json_read.call(s0,"noChargersLost",true);
$G.hiddenOptionsOnly = $F.json_read.call(s0,"hiddenOptionsOnly",true);
$G.noMinecarts = $F.json_read.call(s0,"noMinecarts",true);
$G.noActives = $F.json_read.call(s0,"noActives",true);
$G.noItems = $F.json_read.call(s0,"noItems",true);
$G.en1_1 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en1_1","o_fatty"));
$G.en1_2 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en1_2","o_fatty"));
$G.en1_3 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en1_3","o_fatty"));
$G.en2_1 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en2_1","o_fatty"));
$G.en2_2 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en2_2","o_fatty"));
$G.en2_3 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en2_3","o_fatty"));
$G.en3_1 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en3_1","o_fatty"));
$G.en3_2 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en3_2","o_fatty"));
$G.en3_3 = $f.asset_get_index.call(s0,$F.json_read.call(s0,"en3_3","o_fatty"));
$F.json_close.call(s0);
}
}
};
// gml_GlobalScript_loc.gml
$F.loc = function(arg0){ const s0 = this;
{
var v = $f.ds_map_find_value.call(s0,$G.lang_current,arg0);
if ($t(((!($t($F.__is_undefined_override.call(s0,v))))))) { return v; }
var eng = $f.ds_map_find_value.call(s0,$G.langdata,"en");
if ($t(($F.__is_undefined_override.call(s0,eng)))) { return arg0; }
v = $f.ds_map_find_value.call(s0,eng,arg0);
if ($t(((!($t($F.__is_undefined_override.call(s0,v))))))) { return v; }
return arg0;
}
};
$F.loc_exists = function(arg0){ const s0 = this;
{
var v = $f.ds_map_find_value.call(s0,$G.lang_current,arguments[0]);
if ($t(((!($t($F.__is_undefined_override.call(s0,v))))))) { return true; }
var eng = $f.ds_map_find_value.call(s0,$G.langdata,"en");
if ($t(($F.__is_undefined_override.call(s0,eng)))) { return false; }
v = $f.ds_map_find_value.call(s0,eng,arguments[0]);
if ($t(((!($t($F.__is_undefined_override.call(s0,v))))))) { return true; }
return false;
}
};
// gml_GlobalScript_loc_lang.gml
$F.loc_lang = function(arg0,arg1){ const s0 = this;
{
var _l = $G.language;
$G.language = arg0;
var res = $F.loc.call(s0,arg1);
$G.language = _l;
return res;
}
};
// gml_GlobalScript_locale_restore_sprites.gml
$F.locale_restore_sprites = function(){ const s0 = this;
{
var lspr = $G.defsprites;
var key = $f.ds_map_find_first.call(s0,lspr);
while ($t(((!($t($F.__is_undefined_override.call(s0,$f.ds_map_find_value.call(s0,lspr,key)))))))) {
var spr = $f.ds_map_find_value.call(s0,lspr,key);
$f.sprite_replace.call(s0,spr[5],spr[0],spr[2],0,0,spr[3],spr[4]);
key = $f.ds_map_find_next.call(s0,lspr,key);
}
}
};
// gml_GlobalScript_locale_set.gml
$F.locale_set = function(arg0){ const s0 = this;
{
var langdata = $f.ds_map_find_value.call(s0,$G.langdata,arg0);
$G.language = arg0;
$F.print.call(s0,"Setting language to",arg0);
if ($t(((($G.language != "en") && (!($t($F.__is_undefined_override.call(s0,$f.ds_map_find_value.call(s0,langdata,"LocaleSprites"))))))))) {
$F.locale_sprites.call(s0,$f.ds_map_find_value.call(s0,langdata,"LocaleSprites"));
$G.fist_lang_switch = false;
} else {
$F.locale_restore_sprites.call(s0);
}
$G.lang_current = langdata;
}
};
// gml_GlobalScript_locale_sprites.gml
$F.locale_sprites = function(arg0){ const s0 = this;
{
var lang = $G.language;
var lspr = arg0;
for (var i = 0; (i < $f.ds_list_size.call(s0,lspr)); (i++)) {
var key = $f.ds_list_find_value.call(s0,lspr,i);
var asset = $f.asset_get_index.call(s0,key);
$f.show_debug_message.call(s0,("Localing sprite: " + $f.string.call(s0,key)));
if ($t(((!($t($f.sprite_exists.call(s0,asset))))))) {
$f.show_debug_message.call(s0,"Sprite doesn't exists");
} else {
var path = (((("locales/assets_" + $f.string.call(s0,lang)) + "/") + key) + ".png");
if ($t(((!($t($f.file_exists.call(s0,path))))))) {
$f.show_debug_message.call(s0,"Image doesn't exists");
} else {
var frames = $f.sprite_get_number.call(s0,asset);
var xoff = $f.sprite_get_xoffset.call(s0,asset);
var yoff = $f.sprite_get_yoffset.call(s0,asset);
if ($t(($G.fist_lang_switch))) {
var sprname = $f.sprite_get_name.call(s0,asset);
var imgnumb = $f.sprite_get_number.call(s0,asset);
if ($t(((frames != imgnumb)))) {
$f.show_debug_message.call(s0,"Image number does not match");
continue;
}
var savepath = (("loctemp/" + sprname) + ".png");
var _xoff = $f.sprite_get_xoffset.call(s0,asset);
var _yoff = $f.sprite_get_yoffset.call(s0,asset);
$F.sprite_save_striped.call(s0,asset,savepath);
$f.ds_map_set.call(s0,$G.defsprites,sprname,[savepath,sprname,imgnumb,_xoff,_yoff,asset]);
}
$f.sprite_replace.call(s0,asset,path,frames,0,0,xoff,yoff);
}
}
}
}
};
// gml_GlobalScript_locales_load.gml
$F.locales_load = function(){ const s0 = this;
{
$G.languages = $f.ds_list_create.call(s0);
$G.langdata = $f.ds_map_create.call(s0);
$G.defsprites = $f.ds_map_create.call(s0);
$G.lang_current = undefined;
$G.fist_lang_switch = true;
var ffind = $f.file_find_first.call(s0,"locales/*.json",0);
var list = "";
$f.directory_destroy.call(s0,"loctemp");
$f.directory_create.call(s0,"loctemp");
while ($t(((ffind != "")))) {
var langname = $f.string_replace.call(s0,ffind,".json","");
$f.ds_list_add.call(s0,$G.languages,langname);
var langtext = $F.file_read.call(s0,("locales/" + ffind));
var langjson = $f.json_decode.call(s0,langtext);
if ($t(((!($t($F.__is_undefined_override.call(s0,langjson))))))) { $f.ds_map_set.call(s0,$G.langdata,langname,langjson); } else { list += ((ffind + ", ")); }
ffind = $f.file_find_next.call(s0);
$f.show_debug_message.call(s0,langname);
}
if ($t((($G.language == "unset")))) {
var lang = $f.os_get_language.call(s0);
if ($t((($f.ds_list_find_index.call(s0,$G.languages,lang) == (-(1)))))) { lang = "en"; }
$G.language = lang;
$F.save_data_global.call(s0,"language",lang);
}
$G.lang_current = $f.ds_map_find_value.call(s0,$G.langdata,$G.language);
if ($t(($F.__is_undefined_override.call(s0,$G.lang_current)))) {
$G.language = "en";
if ($t(($F.__is_undefined_override.call(s0,$f.ds_map_find_value.call(s0,$G.langdata,"en"))))) {
for (const s1 of $with(s0, ((14/*o_overgame*/)))) { s1.locales_failed = true; }
$G.lang_current = $f.ds_map_create.call(s0);
return;
}
}
$F.locale_set.call(s0,$G.language);
if ($t(((list != "")))) { $f.show_message_async.call(s0,("Failed to load locales for:#" + list)); }
}
};
// gml_GlobalScript_macros.gml
$F.__is_undefined_override = function(arg0){ const s0 = this;
{
return ((arg0 == undefined) || (arg0 == null));
}
};
$F.instance_is = function(arg0,arg1){ const s0 = this;
{
return ($t($f.instance_exists.call(s0,arg0)) && $t((((arg0.object_index == arg1) || $t($f.object_is_ancestor.call(s0,arg0.object_index,arg1))))));
}
};
$F.instance_last = function(arg0){ const s0 = this;
{
if ($t(((!($t($f.instance_exists.call(s0,arg0))))))) { return (-(4)); }
return $f.instance_find.call(s0,arg0,$f.irandom.call(s0,($f.instance_number.call(s0,arg0) - 1)));
}
};
$F.array_indexof = function(arg0,arg1){ const s0 = this;
{
var l = $f.array_length.call(s0,arg0);
for (var i = 0; (i < l); (i++)) {
if ($t(((arg0[i] == arg1)))) { return i; }
}
return (-(1));
}
};
$F.orandom = function(arg0){ const s0 = this;
{
return $f.random_range.call(s0,(-(arg0)),arg0);
}
};
$F.scr_game_unpause = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((15/*o_control*/)))) {
if ($t(((!($t(s1.paused)))))) { continue; }
s1.paused = false;
$f.instance_activate_all.call(s1);
$f.audio_resume_all.call(s1);
if ($t(($f.surface_exists.call(s1,s1.pausesprite)))) { $f.surface_free.call(s1,s1.pausesprite); }
for (const s2 of $with(s1, ((59/*o_options*/)))) { $f.instance_destroy.call(s2); }
$f.event_user.call(s1,1);
}
}
};
$INIT.push(function(){ const s0 = $G;
$G.mouse_type = 0;
$G.cam_x = 0;
$G.cam_y = 0;
$f.window_set_cursor.call(s0,(-1));
});
// gml_GlobalScript_moms_hands_number.gml
$F.moms_hands_number = function(arg0){ const s0 = this;
{
var enemyCount = 0;
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,(81/*o_enemy*/))); s0.ii += 1) {
var o = $f.instance_find.call(s0,(81/*o_enemy*/),s0.ii);
if ($t((((o.object_index == (99/*o_moms_hand*/)) && $t((($t((($t(o.bringsEnemies) && $t(arg0)))) || $t((((!($t(o.bringsEnemies))) && (!($t(arg0))))))))))))) { (enemyCount++); }
}
return enemyCount;
}
};
// gml_GlobalScript_not_gurgle.gml
$F.not_gurgle = function(){ const s0 = this;
{
var enemyCount = 0;
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,(81/*o_enemy*/))); s0.ii += 1) {
var o = $f.instance_find.call(s0,(81/*o_enemy*/),s0.ii);
if ($t((((o.object_index != (89/*o_gurgle*/)) || $t((((o.object_index == (89/*o_gurgle*/)) && (o.charmed == 1)))))))) { (enemyCount++); }
}
return enemyCount;
}
};
// gml_GlobalScript_object_get_depth.gml
$F.object_get_depth = function(arg0){ const s0 = this;
{
var objID = arg0;
var ret = 0;
if ($t((((objID >= 0) && (objID < $f.array_length_1d.call(s0,$G.__objectID2Depth)))))) { ret = $G.__objectID2Depth[objID]; }
return ret;
}
};
// gml_GlobalScript_pack.gml
$F.pack = function(){ const s0 = this;
{
var arr;
for (var i = 0; (i < arguments.length); (i++)) { (arr ??= [])[i] = arguments[i]; }
return arr;
}
};
// gml_GlobalScript_parameter_get.gml
$F.parameter_get = function(arg0){ const s0 = this;
{
for (var i = 0; (i < $f.parameter_count.call(s0)); (i++)) {
if ($t((($f.parameter_string.call(s0,i) == arg0)))) { return 1; }
}
return 0;
}
};
// gml_GlobalScript_pill_skin.gml
$F.pill_skin = function(arg0){ const s0 = this;
{
return $f.ds_list_find_value.call(s0,$oi(15).randompills,($f.abs.call(s0,arg0) - 1));
}
};
// gml_GlobalScript_place_baby.gml
$F.place_baby = function(arg0,arg1,arg2,arg3,arg4){ const s0 = this;
{
var babyindex = $f.asset_get_index.call(s0,("o_baby_" + $F.get_baby_data.call(s0,"name",arg2)));
var modded = 0;
if ($t(($f.variable_struct_get.call(s0,$G.modBabies,$f.string.call(s0,arg2))))) {
babyindex = (2/*o_baby_Custom*/);
modded = 1;
}
var bb = $F.instance_create.call(s0,(s0.x + arg0),(s0.y + arg1),babyindex);
bb.actualX = (s0.actualX + arg0);
bb.actualY = (s0.actualY + arg1);
if ($t((s0.minecart))) {
$G.noMinecarts = false;
bb.minecart = true;
bb.bottomRail = (s0.bottomRail + arg1);
bb.topRail = (s0.topRail + arg1);
}
if ($t((modded))) {
for (const s1 of $with(s0, (bb))) {
var customdata = $f.variable_struct_get.call(s1,$G.modBabies,$f.string.call(s1,arg2));
if ($t(((!($t($F.__is_undefined_override.call(s1,customdata))))))) {
var stats = $f.variable_struct_get.call(s1,customdata,"stats");
s1.type = customdata.nid;
if ($t(((!($t($F.__is_undefined_override.call(s1,stats))))))) {
s1.shotspeed = (stats.shotspeed ?? s1.shotspeed);
s1.damage = (stats.damage ?? s1.damage);
s1.hp = (stats.hp ?? s1.hp);
s1.maxhp = (stats.maxhp ?? s1.maxhp);
}
var sprites = $f.variable_struct_get.call(s1,customdata,"sprites");
if ($t(((!($t($F.__is_undefined_override.call(s1,sprites))))))) {
s1.state_idle = ($f.variable_struct_get.call(s1,sprites,"idle") ?? s1.state_idle);
s1.state_shoot = ($f.variable_struct_get.call(s1,sprites,"shoot") ?? s1.state_shoot);
}
if ($t(((!($t(s1.type)))))) { $f.instance_destroy.call(s1); }
}
}
}
if ($t((($t($F.check_item.call(s0,1,6)) && $t(arg4))))) {
if ($t(($F.isDefensiveBaby.call(s0,arg2)))) {
var N = $f.collision_line.call(s0,(s0.actualX + 22),(s0.actualY + 22),((s0.actualX + 45) + 22),(s0.actualY + 22),(17/*o_spot*/),false,true);
if ($t(((N != (-(4)))))) {
for (const s1 of $with(s0, (N))) {
$F.place_baby.call(s1,22,40,20,false,true);
s1.a = $F.instance_create.call(s1,(s1.x + 22),(s1.y + 33),(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s1,(65/*s_knife_pull*/),0.8,1);
$f.instance_destroy.call(s1);
}
}
}
}
if ($t((($t($F.check_item.call(s0,1,7)) && $t(arg4))))) {
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1.05);
s0.a = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 40),(105/*explosion*/));
s0.a.sprite_index = (188/*s_farding*/);
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.image_speed = $F.gn.call(s0,0.33);
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((($f.distance_to_object.call(s1,s0) < 45) && (!($t(s1.immunedToGases)))) && (s1.charmed == (-(1))))))) { $F.set_poison.call(s1,10); }
}
}
if ($t(((arg2 == 11)))) { $F.s_play.call(s0,(9/*s_bbf_place*/),0.9,1); } else { if ($t(((arg2 == 12)))) { $F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),1.5,1.5); } else { if ($t(((arg2 == 23)))) { $F.s_play.call(s0,(91/*s_arc_bouncehard*/),0.9,1); } else { if ($t(((arg2 == 24)))) { $oi(15).acidBabies += 1; } else { if ($t((arg3))) { $F.s_play.call(s0,(190/*s_baby_place*/),0.9,1); } } } } }
if ($t(((arg2 == 25)))) { $F.s_play.call(s0,(18/*s_baby_avel_ghost*/),0.8,1); }
if ($t(($F.isProductiveBaby.call(s0,arg2)))) { $G.noChads = false; }
if ($t(((arg2 == 20)))) {
var spikeColumn = 0;
for (s0.jj = 0; (s0.jj < 10); s0.jj += 1) {
var spikeCount = 0;
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,(42/*o_baby_SpikeBaby*/))); s0.ii += 1) {
var o = $f.instance_find.call(s0,(42/*o_baby_SpikeBaby*/),s0.ii);
if ($t((((o.x < ((((180 + ((s0.jj * 45))) + 22) + 10))) && (o.x > (((((180 + ((s0.jj * 45))) + 22)) - 10))))))) {
(spikeCount++);
if ($t(((spikeCount >= 6)))) { (spikeColumn++); }
}
}
}
if ($t(((spikeColumn >= 2)))) { $F.checkAchievement.call(s0,23,true,false); }
}
if ($t(((($t($F.check_item.call(s0,0,16)) && (((s0.x + arg0)) < 225)) && $t(arg4))))) {
bb.shadowDefense = 200;
bb.shadowGlow = 2;
$F.s_play.call(s0,(104/*s_tear_boomerang*/),0.8,1);
}
return bb;
}
};
// gml_GlobalScript_place_baby_ShapeShifter.gml
$F.place_baby_ShapeShifter = function(arg0){ const s0 = this;
{
var xx = (s0.actualX + 22);
var yy = (s0.actualY + 22);
var col = 32768;
if ($t((($G.mouse_type == 2)))) {
if ($t((((($t($F.c_p.call(s0,xx,(yy - 45))) && $t($F.c_p.call(s0,xx,(yy + 45)))) && $t($F.c_p.call(s0,(xx + 45),(yy - 45)))) && ($G.shapeFlip == 0))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == xx) && (jj == ((yy - 45)))))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45))))))) || $t((((ii == ((xx + 45))) && (jj == ((yy - 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,(xx - 45),yy)) && $t($F.c_p.call(s0,(xx + 45),yy))) && $t($F.c_p.call(s0,(xx + 45),(yy + 45)))) && ($G.shapeFlip == 1))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == ((xx - 45))) && (jj == yy)))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == ((xx + 45))) && (jj == yy))))) || $t((((ii == ((xx + 45))) && (jj == ((yy + 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,xx,(yy - 45))) && $t($F.c_p.call(s0,xx,(yy + 45)))) && $t($F.c_p.call(s0,(xx - 45),(yy + 45)))) && ($G.shapeFlip == 2))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == xx) && (jj == ((yy - 45)))))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45))))))) || $t((((ii == ((xx - 45))) && (jj == ((yy + 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,(xx - 45),yy)) && $t($F.c_p.call(s0,(xx + 45),yy))) && $t($F.c_p.call(s0,(xx - 45),(yy - 45)))) && ($G.shapeFlip == 3))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == ((xx - 45))) && (jj == yy)))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == ((xx + 45))) && (jj == yy))))) || $t((((ii == ((xx - 45))) && (jj == ((yy - 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t(((arg0 == 0)))) {
$F.s_play.call(s0,(188/*s_baby_fail*/),0.9,1);
} else {
col = 255;
} } } } }
if ($t(((arg0 == 1)))) {
if ($t(((($G.shapeFlip == 0) || ($G.shapeFlip == 2))))) {
for (var j = 0; (j < 3); j += 1) {
if ($t((((j > ((((45 - s0.y)) / 45))) && (j < ((((360 - s0.y)) / 45))))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,(((s0.y - 45)) + ((45 * j))),1,1,0,col,0.66); }
}
}
if ($t(((($G.shapeFlip == 1) || ($G.shapeFlip == 3))))) {
for (var j = 0; (j < 3); j += 1) {
if ($t((((j < ((((640 - s0.x)) / 45))) && (j > ((((180 - s0.x)) / 45))))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(((s0.x - 45)) + ((45 * j))),s0.y,1,1,0,col,0.66); }
}
}
if ($t(((((s0.y < (($B.room_height - 90))) && (s0.x < (($B.room_width - 55)))) && ($G.shapeFlip == 1))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x + 45),(s0.y + 45),1,1,0,col,0.66); }
if ($t(((((s0.x > 180) && (s0.y < (($B.room_height - 90)))) && ($G.shapeFlip == 2))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x - 45),(s0.y + 45),1,1,0,col,0.66); }
if ($t(((((s0.y > 45) && (s0.x > 180)) && ($G.shapeFlip == 3))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x - 45),(s0.y - 45),1,1,0,col,0.66); }
if ($t(((((s0.x < (($B.room_width - 55))) && (s0.y > 45)) && ($G.shapeFlip == 0))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x + 45),(s0.y - 45),1,1,0,col,0.66); }
}
}
if ($t((($G.mouse_type == 3)))) {
if ($t(((($t($F.c_p.call(s0,(xx + 45),yy)) && $t($F.c_p.call(s0,xx,(yy + 45)))) && $t($F.c_p.call(s0,(xx + 45),(yy + 45))))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == xx) && (jj == yy)))) || $t((((ii == ((xx + 45))) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45))))))) || $t((((ii == ((xx + 45))) && (jj == ((yy + 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t(((arg0 == 0)))) {
$F.s_play.call(s0,(188/*s_baby_fail*/),0.9,1);
} else {
col = 255;
} }
if ($t(((arg0 == 1)))) {
$f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,s0.y,1,1,0,col,0.66);
if ($t(((s0.x < (($B.room_width - 55)))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x + 45),s0.y,1,1,0,col,0.66); }
if ($t(((s0.y < (($B.room_height - 90)))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,(s0.y + 45),1,1,0,col,0.66); }
if ($t((((s0.x < (($B.room_width - 55))) && (s0.y < (($B.room_height - 90))))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x + 45),(s0.y + 45),1,1,0,col,0.66); }
}
}
if ($t((($G.mouse_type == 4)))) {
if ($t((((($t($F.c_p.call(s0,xx,(yy - 45))) && $t($F.c_p.call(s0,xx,(yy + 45)))) && $t($F.c_p.call(s0,xx,(yy + 90)))) && ($G.shapeFlip == 0))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == xx) && (jj == ((yy - 45)))))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45))))))) || $t((((ii == xx) && (jj == ((yy + 90)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,(xx - 45),yy)) && $t($F.c_p.call(s0,(xx + 45),yy))) && $t($F.c_p.call(s0,(xx + 90),yy))) && ($G.shapeFlip == 1))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == ((xx - 45))) && (jj == yy)))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == ((xx + 45))) && (jj == yy))))) || $t((((ii == ((xx + 90))) && (jj == yy)))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t(((arg0 == 0)))) {
$F.s_play.call(s0,(188/*s_baby_fail*/),0.9,1);
} else {
col = 255;
} } }
if ($t(((arg0 == 1)))) {
if ($t((($G.shapeFlip == 0)))) {
for (var j = 0; (j < 4); j += 1) {
if ($t((((j > ((((45 - s0.y)) / 45))) && (j < ((((360 - s0.y)) / 45))))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,(((s0.y - 45)) + ((45 * j))),1,1,0,col,0.66); }
}
}
if ($t((($G.shapeFlip == 1)))) {
for (var j = 0; (j < 4); j += 1) {
if ($t((((j < ((((640 - s0.x)) / 45))) && (j > ((((180 - s0.x)) / 45))))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(((s0.x - 45)) + ((45 * j))),s0.y,1,1,0,col,0.66); }
}
}
}
}
if ($t((($G.mouse_type == 5)))) {
if ($t((((($t($F.c_p.call(s0,xx,(yy - 45))) && $t($F.c_p.call(s0,xx,(yy + 45)))) && $t($F.c_p.call(s0,(xx + 45),yy))) && ($G.shapeFlip == 0))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == xx) && (jj == ((yy - 45)))))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45))))))) || $t((((ii == ((xx + 45))) && (jj == yy)))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,(xx - 45),yy)) && $t($F.c_p.call(s0,(xx + 45),yy))) && $t($F.c_p.call(s0,xx,(yy + 45)))) && ($G.shapeFlip == 1))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == ((xx - 45))) && (jj == yy)))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == ((xx + 45))) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,xx,(yy - 45))) && $t($F.c_p.call(s0,xx,(yy + 45)))) && $t($F.c_p.call(s0,(xx - 45),yy))) && ($G.shapeFlip == 2))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == xx) && (jj == ((yy - 45)))))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy + 45))))))) || $t((((ii == ((xx - 45))) && (jj == yy)))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t((((($t($F.c_p.call(s0,(xx - 45),yy)) && $t($F.c_p.call(s0,(xx + 45),yy))) && $t($F.c_p.call(s0,xx,(yy - 45)))) && ($G.shapeFlip == 3))))) {
if ($t(((arg0 == 0)))) {
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
var ii = (s1.actualX + 22);
var jj = (s1.actualY + 22);
if ($t((((($t((((ii == ((xx - 45))) && (jj == yy)))) || $t((((ii == xx) && (jj == yy))))) || $t((((ii == ((xx + 45))) && (jj == yy))))) || $t((((ii == xx) && (jj == ((yy - 45)))))))))) {
$F.place_baby.call(s1,22,40,$G.mouse_type,true,true);
$f.instance_destroy.call(s1);
}
}
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
}
} else { if ($t(((arg0 == 0)))) {
$F.s_play.call(s0,(188/*s_baby_fail*/),0.9,1);
} else {
col = 255;
} } } } }
if ($t(((arg0 == 1)))) {
$f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,s0.y,1,1,0,col,0.66);
if ($t((((s0.x < (($B.room_width - 55))) && ($G.shapeFlip != 2))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x + 45),s0.y,1,1,0,col,0.66); }
if ($t((((s0.y < (($B.room_height - 90))) && ($G.shapeFlip != 3))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,(s0.y + 45),1,1,0,col,0.66); }
if ($t((((s0.x > 180) && ($G.shapeFlip != 0))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x - 45),s0.y,1,1,0,col,0.66); }
if ($t((((s0.y > 45) && ($G.shapeFlip != 1))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,s0.x,(s0.y - 45),1,1,0,col,0.66); }
}
}
}
};
// gml_GlobalScript_push_forward.gml
$F.push_forward = function(arg0,arg1,arg2){ const s0 = this;
{
if ($t((($t((($t(((($oi(15).pushingAction == 0) && $t(arg2)))) || (!($t(arg2)))))) && (s0.hp > 0))))) {
if ($t((arg2))) { $oi(15).pushingAction = 1; }
var N = (-(4));
if ($t((((s0.actualX < $B.room_width) && $t(arg2))))) {
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) { $F.clear_spot.call(s0,(-(22)),(-(40)),1); } else { $F.clear_spot.call(s0,(-(22)),(-(33)),1); }
}
s0.actualX += arg0;
N = $f.collision_rectangle.call(s0,(s0.actualX - 18),s0.actualY,(s0.actualX + 18),(s0.actualY - 27),(23/*o_baby*/),false,true);
if ($t(((N == (-(4)))))) { N = $f.collision_rectangle.call(s0,(s0.actualX - 18),s0.actualY,(s0.actualX + 18),(s0.actualY - 27),(67/*o_tile*/),false,true); }
if ($t(((N != (-(4)))))) {
if ($t((N.minecart))) {
s0.minecart = true;
if ($t(((($f.object_get_parent.call(s0,s0.object_index) == (67/*o_tile*/)) && ($f.object_get_parent.call(s0,N.object_index) == (23/*o_baby*/)))))) {
s0.bottomRail = (N.bottomRail - 7);
s0.topRail = (N.topRail - 7);
} else { if ($t(((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/)) && ($f.object_get_parent.call(s0,N.object_index) == (67/*o_tile*/)))))) {
s0.bottomRail = (N.bottomRail + 7);
s0.topRail = (N.topRail + 7);
} else {
s0.bottomRail = N.bottomRail;
s0.topRail = N.topRail;
} }
N.touchedByMouse = false;
N.minecart = false;
}
if ($t((((($f.object_get_parent.call(s0,s0.object_index) == (67/*o_tile*/)) && ($f.object_get_parent.call(s0,N.object_index) == (23/*o_baby*/))) && $t((($t((((N.type == 20) && $t(arg1)))) || (!($t(arg1)))))))))) {
if ($t(((N.shadowDefense == 0)))) {
N.dontLeaveSpot = true;
N.hp = 0;
N.hittimer = 2;
}
if ($t((((N.type == 20) || (N.shadowDefense > 0))))) {
if ($t(((N.shadowDefense > 0)))) { N.shadowGlow = 2; }
s0.hp = 0;
s0.hittimer = 2;
}
} else {
for (const s1 of $with(s0, (N))) { $F.push_forward.call(s1,arg0,arg1,false); }
}
} else {
var sp2 = $f.collision_point.call(s0,s0.actualX,(s0.actualY - 16),(17/*o_spot*/),false,true);
if ($t(((sp2 == (6/*o_spot_grid*/))))) { sp2 = (-(4)); }
if ($t(((sp2 != (-(4)))))) {
if ($t((sp2.minecart))) {
s0.minecart = true;
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (67/*o_tile*/))))) {
s0.bottomRail = (sp2.bottomRail + 33);
s0.topRail = (sp2.topRail + 33);
}
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
s0.bottomRail = (sp2.bottomRail + 40);
s0.topRail = (sp2.topRail + 40);
}
}
for (const s1 of $with(s0, (sp2))) { $f.instance_destroy.call(s1); }
} else { if ($t(($f.place_meeting.call(s0,s0.actualX,(s0.actualY - 16),(71/*o_unusualFloor*/))))) {
$F.push_forward.call(s0,arg0,arg1,false);
} }
}
}
}
};
// gml_GlobalScript_ragdoll_check.gml
$F.ragdoll_check = function(arg0){ const s0 = this;
{
var enemyCount = 0;
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,arg0)); s0.ii += 1) {
var o = $f.instance_find.call(s0,arg0,s0.ii);
if ($t(($f.collision_rectangle.call(s0,s0.x,30,338,($B.room_height - 30),o,false,true)))) { (enemyCount++); }
}
return enemyCount;
}
};
// gml_GlobalScript_randomize_shoottype.gml
$F.randomize_shoottype = function(arg0){ const s0 = this;
{
var a = 1;
while ($t((($oi(14).unlockedbaby[a] == false)))) {
if ($t((arg0))) { a = $f.choose.call(s0,$f.choose.call(s0,2,6,9,14,16,18,19,25,44),$f.choose.call(s0,28,30,34,36,37,39,40,41)); } else { a = $f.choose.call(s0,$f.choose.call(s0,2,6,7,8,9,14,16,18,19,40,43,44),$f.choose.call(s0,22,25,27,28,30,34,36,37,39,41)); }
}
return a;
}
};
// gml_GlobalScript_render_text.gml
$F.render_text = function(arg0,arg1,arg2,arg3 = 1){ const s0 = this;
{
if ($t(((!($t($f.string_count.call(s0,"@",arg2))))))) { return $F.text.call(s0,arg0,arg1,arg2); }
var _sx = arg0;
var _sy = arg1;
var halign = $f.draw_get_halign.call(s0);
var valign = $f.draw_get_valign.call(s0);
$f.draw_set_halign.call(s0,(0));
$f.draw_set_valign.call(s0,(0));
var d = $f.variable_struct_get.call(s0,$G.__render_text_cache,arg2);
if ($t(((d == undefined)))) {
d = [[],[]];
l = $f.string_length.call(s0,arg2);
var str = "";
var w = 0;
var h = 0;
for (var i = 1; (i <= ((l + 1))); (i++)) {
var c = $f.string_char_at.call(s0,arg2,i);
if ($t((((((c == "@") || (c == "#")) || (c == "\n")) || $t((((i >= l) && (str != "")))))))) {
if ($t(((i >= l)))) { str += c; }
$f.array_push.call(s0,d[0],str,$f.string_width.call(s0,str),$f.string_height.call(s0,str));
w += $f.string_width.call(s0,str);
h = $f.max.call(s0,$f.string_height.call(s0,str),h);
if ($t(((c == "@")))) {
c = $f.string_char_at.call(s0,arg2,(++i));
var drawcol = 16777215;
switch ((c)) {
case "s": {
drawcol = $f.make_color_rgb.call(s0,125,131,141);
break;
}
case "b": {
drawcol = $f.make_color_rgb.call(s0,22,97,223);
break;
}
case "r": {
drawcol = $f.make_color_rgb.call(s0,252,56,0);
break;
}
case "y": {
drawcol = $f.make_color_rgb.call(s0,250,171,0);
break;
}
case "d": {
drawcol = $f.make_color_rgb.call(s0,59,62,67);
break;
}
case "g": {
drawcol = $f.make_color_rgb.call(s0,68,198,22);
break;
}
case "p": {
drawcol = $f.make_color_rgb.call(s0,86,34,110);
break;
}
case "w": {
drawcol = 16777215;
break;
}
case "q": {
arg0 += $F.orandom.call(s0,1);
arg1 += $F.orandom.call(s0,1);
break;
}
case "(": {
var asset = "";
var index = 0;
while ($t(((i <= l)))) {
c = $f.string_char_at.call(s0,arg2,(++i));
if ($t(((c == ":")))) {
var n = "";
while ($t(((i <= l)))) {
c = $f.string_char_at.call(s0,arg2,(++i));
if ($t(((c == ")")))) { break; }
n += c;
}
try {
index = $f.real.call(s0,n);
} catch (e) {
$F.print.call(s0,e.longMessage);
}
}
if ($t(((c == ")")))) {
var spr = $f.asset_get_index.call(s0,asset);
if ($t(((!($t($f.sprite_exists.call(s0,spr))))))) {
if ($t((($f.string_length.call(s0,$f.string_digits.call(s0,asset)) != $f.string_length.call(s0,asset))))) { break; }
spr = $f.real.call(s0,asset);
}
var temp = $f.sprite_duplicate.call(s0,spr);
$f.sprite_collision_mask.call(s0,temp,0,0,0,0,0,0,0,0);
var a = [spr,8,8,index,0,((($f.sprite_get_bbox_right.call(s0,temp) + 1)) - $f.sprite_get_bbox_left.call(s0,temp)),((($f.sprite_get_bbox_bottom.call(s0,temp) + 1)) - $f.sprite_get_bbox_top.call(s0,temp))];
$f.sprite_delete.call(s0,temp);
drawcol = (-(1));
h = $f.max.call(s0,a[2],h);
$f.array_push.call(s0,d[0],a);
break;
} else {
asset += c;
}
}
break;
}
}
if ($t(((drawcol != (-(1)))))) { $f.array_push.call(s0,d[0],drawcol); }
} else { if ($t((((c == "#") || (c == "\n"))))) {
$f.array_push.call(s0,d[0],"\n");
$f.array_push.call(s0,d[1],[w,$f.max.call(s0,$f.string_height.call(s0," "),h)]);
w = 0;
h = 0;
} }
str = "";
} else {
str += c;
}
}
$f.array_push.call(s0,d[1],[w,h]);
$f.variable_struct_set.call(s0,$G.__render_text_cache,arg2,d);
}
var l = $f.array_length.call(s0,d[0]);
var _max = $f.string_height.call(s0,"a");
var pos = 0;
var line = d[1][pos];
if ($t(((halign == 1)))) { arg0 -= ((((line[0] / 2)) * arg3)); }
if ($t(((valign == 1)))) {
for (var i = 0; (i < $f.array_length.call(s0,d[1])); (i++)) { arg1 -= ((((d[1][i][1] / 2)) * arg3)); }
}
for (var i = 0; (i < l); (i++)) {
var str = d[0][i];
if ($t(($f.is_string.call(s0,str)))) {
if ($t(((str == "\n")))) {
arg0 = _sx;
if ($t(((valign == 2)))) { arg1 -= ((line[1] * arg3)); } else { arg1 += ((line[1] * arg3)); }
line = d[1][(++pos)];
if ($t(((halign == 1)))) { arg0 -= ((((line[0] / 2)) * arg3)); }
} else {
if ($t(((halign == 2)))) { arg0 -= ((d[0][(i + 1)] * arg3)); }
$F.text.call(s0,arg0,arg1,str,$f.draw_get_color.call(s0),$f.draw_get_alpha.call(s0),arg3);
if ($t(((halign != 2)))) { arg0 += ((d[0][(i + 1)] * arg3)); }
i += 2;
}
} else { if ($t(($f.is_array.call(s0,str)))) {
if ($t(((halign == 2)))) { arg0 -= ((((((str[1] - $f.string_width.call(s0,"A"))) + 2)) * arg3)); }
var sprite = str[0];
var step = ($f.round.call(s0,($f.max.call(s0,0,(str[5] - 16)) / 8)) * 8);
var dx = ((((arg0 - (($f.sprite_get_width.call(s0,sprite) / 2)))) + step) + 1);
var dy = (((arg1 - (($f.sprite_get_height.call(s0,sprite) / 2)))) + 4);
var offx = $f.sprite_get_xoffset.call(s0,sprite);
var offy = $f.sprite_get_yoffset.call(s0,sprite);
arg0 += step;
$f.sprite_set_offset.call(s0,sprite,0,0);
$f.draw_sprite_ext.call(s0,sprite,str[3],dx,dy,arg3,arg3,0,(16777215),$f.draw_get_alpha.call(s0));
arg0 += step;
$f.sprite_set_offset.call(s0,sprite,offx,offy);
if ($t(((halign != 2)))) { arg0 += ((((((str[1] - $f.string_width.call(s0,"A"))) + 2)) * arg3)); }
} else {
$f.draw_set_color.call(s0,str);
} }
}
$f.draw_set_halign.call(s0,halign);
$f.draw_set_valign.call(s0,valign);
}
};
$INIT.push(function(){ const s0 = $G;
$G.__render_text_cache = {};
});
// gml_GlobalScript_s_play.gml
$F.s_play = function(arg0,arg1 = 0.9,arg2 = arg1){ const s0 = this;
{
var lev = 1;
if ($t(($f.audio_is_playing.call(s0,arg0)))) { lev = 0.55; }
var snd = $f.audio_play_sound.call(s0,arg0,0.5,0);
$f.audio_sound_pitch.call(s0,snd,$f.random_range.call(s0,arg1,arg2));
$f.audio_sound_gain.call(s0,snd,($G.volumeSound * lev),0);
return snd;
}
};
$F.s_play_pitch = function(arg0,arg1){ const s0 = this;
{
var snd = $F.s_play.call(s0,arg0);
$f.audio_sound_pitch.call(s0,snd,arg1);
return snd;
}
};
// gml_GlobalScript_save_data.gml
$F.save_data = function(arg0,arg1){ const s0 = this;
{
$F.json_open.call(s0,$G.currentSaveFile);
$F.json_write.call(s0,arg0,arg1);
$F.json_close.call(s0);
return arg1;
}
};
// gml_GlobalScript_save_data_global.gml
$F.save_data_global = function(arg0,arg1){ const s0 = this;
{
$F.json_open.call(s0,"iruleGlobal.dat");
if ($t(($f.is_string.call(s0,arg1)))) { $F.json_write.call(s0,arg0,arg1); } else { $F.json_write.call(s0,arg0,arg1); }
$F.json_close.call(s0);
return arg1;
}
};
// gml_GlobalScript_save_run.gml
$F.save_run = function(){ const s0 = this;
{
if ($t(((($t(((($G.gameMode == 0) || ($G.gameMode == 1)))) && ($G.level > 0)) && ($G.gameover == 0))))) {
$F.json_delete.call(s0,$G.currentRunFile);
$F.json_open.call(s0,$G.currentRunFile);
$F.json_write.call(s0,"seed",$G.seed);
$F.json_write.call(s0,"level",$G.level);
$F.json_write.call(s0,"loop",$G.loop);
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).availablebabies)); (s0.i++)) {
$F.json_write.call(s0,("availablebabies" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).availablebabies,s0.i));
$F.json_write.call(s0,"availablebabiesCount",$f.ds_list_size.call(s0,$oi(15).availablebabies));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).myitemsTier1)); (s0.i++)) {
$F.json_write.call(s0,("myitemsTier1_" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).myitemsTier1,s0.i));
$F.json_write.call(s0,"myitemsTier1Count",$f.ds_list_size.call(s0,$oi(15).myitemsTier1));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).myitemsTier2)); (s0.i++)) {
$F.json_write.call(s0,("myitemsTier2_" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).myitemsTier2,s0.i));
$F.json_write.call(s0,"myitemsTier2Count",$f.ds_list_size.call(s0,$oi(15).myitemsTier2));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).myitemsActive)); (s0.i++)) {
$F.json_write.call(s0,("myitemsActive_" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).myitemsActive,s0.i));
$F.json_write.call(s0,"myitemsActiveCount",$f.ds_list_size.call(s0,$oi(15).myitemsActive));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).possiblebabies)); (s0.i++)) {
$F.json_write.call(s0,("possiblebabies" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).possiblebabies,s0.i));
$F.json_write.call(s0,"possiblebabiesCount",$f.ds_list_size.call(s0,$oi(15).possiblebabies));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).possibleitemsTier1)); (s0.i++)) {
$F.json_write.call(s0,("possibleitemsTier1_" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).possibleitemsTier1,s0.i));
$F.json_write.call(s0,"possibleitemsTier1Count",$f.ds_list_size.call(s0,$oi(15).possibleitemsTier1));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).possibleitemsTier2)); (s0.i++)) {
$F.json_write.call(s0,("possibleitemsTier2_" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).possibleitemsTier2,s0.i));
$F.json_write.call(s0,"possibleitemsTier2Count",$f.ds_list_size.call(s0,$oi(15).possibleitemsTier2));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).possibleitemsActive)); (s0.i++)) {
$F.json_write.call(s0,("possibleitemsActive_" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).possibleitemsActive,s0.i));
$F.json_write.call(s0,"possibleitemsActiveCount",$f.ds_list_size.call(s0,$oi(15).possibleitemsActive));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).randompills)); (s0.i++)) { $F.json_write.call(s0,("randompills" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).randompills,s0.i)); }
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).mypills)); (s0.i++)) {
$F.json_write.call(s0,("mypills" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).mypills,s0.i));
$F.json_write.call(s0,"mypillsCount",$f.ds_list_size.call(s0,$oi(15).mypills));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).possiblecurses)); (s0.i++)) {
$F.json_write.call(s0,("possiblecurses" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).possiblecurses,s0.i));
$F.json_write.call(s0,"possiblecursesCount",$f.ds_list_size.call(s0,$oi(15).possiblecurses));
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).mycurses)); (s0.i++)) {
$F.json_write.call(s0,("mycurses" + $f.string.call(s0,s0.i)),$f.ds_list_find_value.call(s0,$oi(15).mycurses,s0.i));
$F.json_write.call(s0,"mycursesCount",$f.ds_list_size.call(s0,$oi(15).mycurses));
}
$F.json_write.call(s0,"blackCandle",$G.blackCandle);
$F.json_write.call(s0,"currentActive",$G.currentActive);
$F.json_write.call(s0,"money",$G.money);
$F.json_write.call(s0,"gameMode",$G.gameMode);
$F.json_write.call(s0,"babyInTheMysteryGift",$G.babyInTheMysteryGift);
$F.json_write.call(s0,"babyUsedLast",$oi(15).babyUsedLast);
$F.json_write.call(s0,"friendBalled",$G.friendBalled);
$F.json_write.call(s0,"friendBalledSprite",$G.friendBalledSprite);
$F.json_write.call(s0,"babyPacked",$G.babyPacked);
$F.json_write.call(s0,"babyPackedhp",$G.babyPackedhp);
$F.json_write.call(s0,"babyPackedSmart",$G.babyPackedSmart);
$F.json_write.call(s0,"babyPackedShadowShield",$G.babyPackedShadowShield);
$F.json_write.call(s0,"babyPackedExcited",$G.babyPackedExcited);
$F.json_write.call(s0,"babyPackedStrong",$G.babyPackedStrong);
$F.json_write.call(s0,"babyPackedExtinguished",$G.babyPackedExtinguished);
$F.json_write.call(s0,"babyPackedShootType",$G.babyPackedShootType);
$F.json_write.call(s0,"dropper",$G.dropper);
$F.json_write.call(s0,"pokeGo",$G.pokeGo);
for (s0.i = 0; (s0.i < 6); s0.i += 1) { $F.json_write.call(s0,("charger_alive" + $f.string.call(s0,s0.i)),$oi(15).charger_alive[s0.i]); }
for (s0.i = 0; (s0.i < $G.ingamePills); s0.i += 1) { $F.json_write.call(s0,("revealedpill" + $f.string.call(s0,s0.i)),$oi(15).revealedpill[s0.i]); }
$F.json_write.call(s0,"chargerToken",$G.chargerToken);
$F.json_write.call(s0,"noChads",$G.noChads);
$F.json_write.call(s0,"noChargersLost",$G.noChargersLost);
$F.json_write.call(s0,"hiddenOptionsOnly",$G.hiddenOptionsOnly);
$F.json_write.call(s0,"noMinecarts",$G.noMinecarts);
$F.json_write.call(s0,"noActives",$G.noActives);
$F.json_write.call(s0,"en1_1",$f.object_get_name.call(s0,$G.en1_1));
$F.json_write.call(s0,"en1_2",$f.object_get_name.call(s0,$G.en1_2));
$F.json_write.call(s0,"en1_3",$f.object_get_name.call(s0,$G.en1_3));
$F.json_write.call(s0,"en2_1",$f.object_get_name.call(s0,$G.en2_1));
$F.json_write.call(s0,"en2_2",$f.object_get_name.call(s0,$G.en2_2));
$F.json_write.call(s0,"en2_3",$f.object_get_name.call(s0,$G.en2_3));
$F.json_write.call(s0,"en3_1",$f.object_get_name.call(s0,$G.en3_1));
$F.json_write.call(s0,"en3_2",$f.object_get_name.call(s0,$G.en3_2));
$F.json_write.call(s0,"en3_3",$f.object_get_name.call(s0,$G.en3_3));
$F.json_close.call(s0);
$F.save_data.call(s0,"brokenSorbet",$G.brokenSorbet);
$F.save_data.call(s0,"killedEnemies",$G.killedEnemies);
for (s0.i = 0; (s0.i < $G.ingameMonsters); s0.i += 1) { $F.save_data.call(s0,("enemykillcount" + $f.string.call(s0,s0.i)),$oi(14).enemykillcount[s0.i]); }
$F.save_data.call(s0,"usedPills",$G.usedPills);
}
}
};
// gml_GlobalScript_scrDrawGameover.gml
$F.scrDrawGameover = function(){ const s0 = this;
{
if ($t((($G.gameover > 0)))) {
var rStart = ((($B.room_width / 2)) - 320);
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0);
if ($t((((($G.gameover > 99) && ($G.gameover < 659)) && (!($t($G.firstDeathEver))))))) {
if ($t((($t($f.keyboard_check_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(-1))))))) { $G.gameover = 659; }
}
if ($t((($G.gameover == 100)))) { $F.s_play.call(s0,(215/*s_scary_shadow*/),0.9,0.9); }
if ($t((($G.gameover == 235)))) {
$f.audio_stop_all.call(s0);
$F.s_play.call(s0,(163/*s_light_switch*/),0.8,0.8);
$F.s_play.call(s0,(216/*s_scary_shadow2*/),1.1,1.1);
s0.goShake = 3;
s0.goShift = 0.1;
}
if ($t(((($G.gameover > 100) && ($G.gameover <= 380))))) {
if ($t((($G.gameover < 235)))) {
s0.goShift += ((((0 - s0.goShift)) * 0.05));
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),0,rStart,(0 + s0.goShift),1,1,0,(16777215),(1 - ((s0.goShift / 40))));
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),15,s0.x,s0.y,$B.room_width,1,0,(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(4 + s0.goPic),(rStart - ((s0.goShift * 2))),(0 + s0.goShift),(1 + (($G.gameover * 0.00066))),(1 + (($G.gameover * 0.00033))),0,(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(2 + s0.goPic),(rStart + ((s0.goShift * 2))),0,1,1,0,(16777215),1);
} else {
s0.goShift += ((((0 - s0.goShift)) * 0.33));
if ($t((($G.gameover > 330)))) { s0.goSlide2 += 1; }
s0.goSlide += s0.goSlide2;
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),1,rStart,(0 + ((s0.goSlide * 0.66))),1,1,0,(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(6 + s0.goPic),(rStart + ((s0.goSlide * 0.66))),0,(1 + ((s0.goShift * 0.66))),1,0,(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(8 + s0.goPic),(rStart - ((s0.goSlide * 0.66))),0,1,1,0,(16777215),1);
}
}
if ($t((($G.gameover == 330)))) { $F.s_play.call(s0,(157/*s_ragdoll_whoosh*/),0.4,0.4); }
if ($t((($G.gameover <= 235)))) {
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),16,s0.x,s0.y,$B.room_width,1,0,(16777215),1);
} else {
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),15,s0.x,(s0.y - 40),$B.room_width,1,0,(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),16,s0.x,(s0.y + 40),$B.room_width,1,0,(16777215),1);
}
var g = 0;
if ($t(((s0.goShake > 0)))) {
if ($t(((((s0.goShake % 4)) == 0)))) { g = (s0.goShake * 0.025); } else { g = (s0.goShake * (-(0.025))); }
s0.goShake -= 1;
}
if ($t((($G.gameover == 380)))) {
$F.s_play.call(s0,(157/*s_ragdoll_whoosh*/),0.8,0.8);
$F.s_play.call(s0,(59/*s_mom_grunt_1*/),1,1);
s0.goShift = 40;
s0.goSlide = 0;
s0.goSlide2 = 0;
}
if ($t(((($G.gameover > 380) && ($G.gameover <= 520))))) {
s0.goShift += ((((0 - s0.goShift)) * 0.05));
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,255,(s0.goShake / 120));
if ($t((($G.gameover == 430)))) {
$F.s_play.call(s0,(146/*s_megaplum_slam1*/),0.9,1);
s0.goShake = 60;
}
if ($t((($G.gameover < 430)))) {
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),10,(((rStart + 10) + ((s0.goShift * 10))) + g),(-(32)),1,1,(0 - ((s0.goShift * 0.5))),(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(13 + s0.goPic),(rStart - ((s0.goShift * 3))),(-(32)),1,1,0,(16777215),((($G.gameover - 380)) * 0.1));
} else {
if ($t((($G.gameover > 490)))) { s0.goSlide2 += 2; }
s0.goSlide += s0.goSlide2;
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),11,((((rStart + 10) + ((s0.goShift * 10))) + g) + ((s0.goSlide * 0.5))),(((0 + s0.goSlide)) - 32),1,1,0,(16777215),1);
}
}
if ($t((($G.gameover == 520)))) {
$F.s_play.call(s0,(157/*s_ragdoll_whoosh*/),0.8,0.8);
$F.s_play.call(s0,(60/*s_mom_grunt_2*/),1,1);
s0.goShift = 40;
s0.goSlide = 0;
s0.goSlide2 = 0;
}
if ($t(((($G.gameover > 520) && ($G.gameover <= 660))))) {
s0.goShift += ((((0 - s0.goShift)) * 0.05));
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,255,(s0.goShake / 120));
if ($t((($G.gameover == 570)))) {
$F.s_play.call(s0,(147/*s_megaplum_slam2*/),0.9,1);
s0.goShake = 60;
}
if ($t((($G.gameover < 570)))) {
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),17,((((rStart - 10) - ((s0.goShift * 10)))) + g),(-(24)),1,1,(0 + ((s0.goShift * 0.5))),(16777215),1);
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(18 + s0.goPic),(rStart + ((s0.goShift * 3))),(-(24)),1,1,0,(16777215),((($G.gameover - 520)) * 0.1));
} else {
if ($t((($G.gameover > 630)))) { s0.goSlide2 += 2; }
s0.goSlide += s0.goSlide2;
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),20,((((((rStart - 10) - ((s0.goShift * 10)))) + g)) - ((s0.goSlide * 0.5))),((-(24)) + s0.goSlide),1,1,0,(16777215),1);
}
}
if ($t((($G.gameover == 660)))) {
$f.audio_stop_all.call(s0);
$F.s_play.call(s0,(77/*s_isaac_grunt*/),1,1);
$F.s_play.call(s0,(76/*s_domestic_abuse*/),1,1);
$G.firstDeathEver = $F.save_data_global.call(s0,"firstDeathEver",0);
s0.goShift = 1;
}
if ($t((($G.gameover == 720)))) {
$F.s_play.call(s0,(179/*s_pill_bad*/),1,1);
s0.goShake = 60;
}
if ($t((($G.gameover == 786)))) {
$F.s_play.call(s0,(39/*s_camethrough*/),0.8,0.8);
s0.goYeet = 11;
}
if ($t((($G.gameover == 790)))) {
s0.music_over = $f.audio_play_sound.call(s0,(224/*mus_game_over_real*/),1,true);
$f.audio_sound_gain.call(s0,s0.music_over,($G.volumeMusic * s0.goMusic),0);
}
if ($t((($G.gameover > 790)))) {
s0.goMusic += ((((1 - s0.goMusic)) * 0.05));
$f.audio_sound_gain.call(s0,s0.music_over,($G.volumeMusic * s0.goMusic),0);
}
if ($t((($G.gameover > 660)))) {
if ($t((($G.gameover < 786)))) { $f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),12,rStart,((-(26)) + g),1,1,0,(16777215),0.8); } else { $f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),12,rStart,((((-(26)) + g)) - ((s0.goShift * 1.33))),1,1,0,(16711680),0.66); }
if ($t((($G.gameover < 720)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,(((720 - $G.gameover)) / 30)); }
if ($t((($G.gameover < 730)))) {
s0.goYeet += 0.13;
$f.draw_sprite_ext.call(s0,(51/*game_over_isaac_yeet*/),s0.goYeet,(rStart + g),0,1,1,0,(16777215),1);
} else { if ($t((($G.gameover < 786)))) {
$f.draw_sprite_ext.call(s0,(51/*game_over_isaac_yeet*/),(9 + s0.goPic),(rStart + g),0,1,1,0,(16777215),1);
} else { if ($t((($G.gameover < 862)))) {
s0.goYeet += 0.125;
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(21 + s0.goPic),rStart,(0 - s0.goShift),1,1,0,(16777215),0.8);
$f.draw_sprite_ext.call(s0,(51/*game_over_isaac_yeet*/),s0.goYeet,(rStart + g),(0 - s0.goShift),1,1,0,(16777215),1);
} else {
$f.draw_sprite_ext.call(s0,(50/*game_over_cutscene*/),(21 + s0.goPic),rStart,(0 - s0.goShift),1,1,0,(16777215),0.8);
$f.draw_sprite_ext.call(s0,(51/*game_over_isaac_yeet*/),(21 + s0.goPic),(rStart + g),(0 - s0.goShift),1,1,0,(16777215),1);
} } }
if ($t((($G.gameover < 730)))) {
s0.goShift += ((((0 - s0.goShift)) * 0.2));
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,255,(s0.goShift * 2));
}
}
if ($t(((s0.gopTimer < 2)))) { s0.gopTimer += 0.1; } else { s0.gopTimer = 0; }
if ($t(((s0.gopTimer < 1)))) { s0.goPic = 0; } else { s0.goPic = 1; }
}
if ($t((($G.gameover > 830)))) {
s0.goShift += ((((20 - s0.goShift)) * 0.05));
$f.draw_sprite_ext.call(s0,(53/*game_over_text*/),0,($B.room_width / 2),(50 + s0.goShift),1,1,0,(16777215),((($G.gameover - 830)) * 0.025));
$F.text.call(s0,($B.room_width / 2),(96 + ((s0.goShift * 0.66))),$F.loc.call(s0,("gameOverMessage" + $f.string.call(s0,s0.gMessage))),$f.make_colour_rgb.call(s0,225,225,247),((($G.gameover - 830)) * 0.025));
for (s0.pButt = 1; (s0.pButt < 3); s0.pButt += 1) {
var xx = ($B.room_width / 2);
var yy = (((($B.room_height / 2)) + 110) + ((20 * s0.pButt)));
s0.txt = $F.loc.call(s0,"gamePausedQuit");
if ($t(((s0.pButt == 1)))) { s0.txt = $F.loc.call(s0,"gamePausedRetry"); }
if ($t((((((($G.cursorx > ((xx - 60))) && ($G.cursorx < ((xx + 60)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11)))) && ($G.gameendtimer == 0))))) {
if ($t((($G.pauseSounds[s0.pButt] == 0)))) {
($G.pauseSounds ??= [])[s0.pButt] = 1;
$F.s_play.call(s0,(203/*snd_blip*/),0.6,0.6);
}
if ($t(($f.mouse_check_button_pressed.call(s0,(1))))) {
if ($t(((s0.pButt == 1)))) {
$F.s_play.call(s0,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
$G.superrestart = true;
}
if ($t(((s0.pButt == 2)))) {
$F.s_play.call(s0,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
}
}
$F.text.call(s0,xx,(yy + 2),s0.txt,65535,1);
} else {
($G.pauseSounds ??= [])[s0.pButt] = 0;
$F.text.call(s0,xx,yy,s0.txt,16777215,1);
}
}
if ($t((($G.gameendtimer > 0)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,16777215,($G.gameendtimer / 30)); }
}
}
};
// gml_GlobalScript_scrDrawHeartHUD.gml
$F.scrDrawHeartHUD = function(){ const s0 = this;
{
if ($t((($G.bossLevel == "")))) {
if ($t(($G.hardmode))) {
var col = 0;
var row = 0;
var wmax = 138;
for (var i = 0; (i < 12); i += 1) {
$f.draw_sprite_ext.call(s0,(15/*ui_heart_hardcore*/),0,(3 + col),(3 + row),1,1,0,s0.image_blend,1);
col += 23;
if ($t(((col >= wmax)))) {
col = 0;
row += 16;
}
}
col = 0;
row = 0;
for (var i = 0; (i < $f.floor.call(s0,($G.hearts / 50))); i += 1) {
$f.draw_sprite_ext.call(s0,(15/*ui_heart_hardcore*/),2,(3 + col),(3 + row),1,1,0,s0.image_blend,1);
col += 23;
if ($t(((col >= wmax)))) {
col = 0;
row += 16;
}
}
col = 0;
row = 0;
if ($t((((($G.hearts % 50)) != 0)))) {
if ($t((($G.hearts > 300)))) {
col = (-(wmax));
row = 16;
}
$f.draw_sprite_ext.call(s0,(15/*ui_heart_hardcore*/),1,((3 + (($f.floor.call(s0,($G.hearts / 50)) * 23))) + col),(3 + row),1,1,0,s0.image_blend,1);
}
} else {
var txt = 16777215;
if ($t((($G.hearts == 0)))) { txt = 8421504; }
$f.draw_sprite_ext.call(s0,(14/*ui_heart*/),0,22,23,1,1,0,s0.image_blend,1);
$F.text.call(s0,22,22,$f.round.call(s0,s0.smoothhearts),txt,1);
}
}
if ($t((s0.coinsevercollected))) {
var txt2 = 16777215;
if ($t((($G.money == 0)))) { txt2 = 8421504; }
var cX = 60;
var cY = 21;
if ($t((($t($G.hardmode) && ($G.loop >= 2))))) {
cX = 155;
cY = 21;
}
if ($t((($G.bossLevel != "")))) {
cX = 15;
cY = 21;
}
$f.draw_sprite_ext.call(s0,(14/*ui_heart*/),1,cX,cY,1,1,0,s0.image_blend,1);
$f.draw_set_halign.call(s0,(0));
$F.text.call(s0,(cX + 10),(cY - 1),$f.round.call(s0,s0.smoothmoney),txt2,1);
$f.draw_set_halign.call(s0,(1));
}
}
};
// gml_GlobalScript_scrDrawWaveHUD.gml
$F.scrDrawWaveHUD = function(){ const s0 = this;
{
if ($t((((s0.totalwaves > 0) && ($G.bossLevel == ""))))) {
var sName = $F.loc.call(s0,("stageName" + $f.string.call(s0,$G.level)));
if ($t((($G.challengeType > 0)))) { sName = $F.loc.call(s0,("challenges" + $f.string.call(s0,$G.challengeType))); }
$f.draw_set_halign.call(s0,(2));
$F.text.call(s0,($B.room_width - 12),326,sName,16777215,1);
$f.draw_set_halign.call(s0,(1));
$f.draw_sprite_ext.call(s0,(22/*ui_wave_meter*/),0,($G.view_width_val - 14),344,($G.maxwaves / 10),1,0,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,(22/*ui_wave_meter*/),1,($G.view_width_val - 14),344,(s0.smoothwave * 1.033),1,0,s0.image_blend,1);
for (var i = 0; (i < (($G.maxwaves / 10))); i += 1) { $f.draw_sprite_ext.call(s0,(22/*ui_wave_meter*/),2,(($G.view_width_val - 14) - ((38 * i))),344,1,1,0,s0.image_blend,1); }
for (var i = 0; (i < (($G.maxwaves / 10))); i += 1) { $f.draw_sprite_ext.call(s0,(23/*ui_wave_skull*/),2,(($G.view_width_val - 56) - ((38 * i))),(348 - s0.milestone[i]),1,1,0,s0.image_blend,1); }
$f.draw_sprite_ext.call(s0,(23/*ui_wave_skull*/),(0 + ((1 * $G.hardmode))),(($G.view_width_val - 14) - ((s0.smoothwave * 38))),348,1,1,0,s0.image_blend,1);
}
if ($t(((($G.bossLevel != "") && $t(s0.level_started))))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((s1.boss))) {
var sName = $F.loc.call(s1,("enemyName" + $f.string.call(s1,s1.type)));
if ($t((($G.challengeType > 0)))) { sName = $F.loc.call(s1,("challenges" + $f.string.call(s1,$G.challengeType))); }
$f.draw_set_halign.call(s1,(2));
$F.text.call(s1,($B.room_width - 12),326,sName,16777215,1);
$f.draw_set_halign.call(s1,(1));
$f.draw_sprite_ext.call(s1,(22/*ui_wave_meter*/),0,($G.view_width_val - 14),340,3,1,0,s1.image_blend,1);
$f.draw_sprite_ext.call(s1,(22/*ui_wave_meter*/),1,($G.view_width_val - 14),340,(((s1.hp / s1.maxhp)) * 3),1,0,s1.image_blend,1);
$f.draw_sprite_ext.call(s1,(22/*ui_wave_meter*/),3,($G.view_width_val - 14),340,(((s1.hp / s1.maxhp)) * 3),1,0,(255),s1.hittimer);
for (var i = 0; (i < 3); i += 1) { $f.draw_sprite_ext.call(s1,(22/*ui_wave_meter*/),2,(($G.view_width_val - 14) - ((38 * i))),340,1,1,0,s1.image_blend,1); }
$f.draw_sprite_ext.call(s1,(23/*ui_wave_skull*/),(0 + ((1 * $G.hardmode))),(($G.view_width_val - 14) - (((((s1.hp / s1.maxhp)) * 38) * 3))),344,1,1,0,s1.image_blend,1);
}
}
}
}
};
// gml_GlobalScript_scrViewSet.gml
$F.scrViewSet = function(){ const s0 = this;
{
$G.view_width_val = 640;
$G.view_height_val = 360;
($B.view_camera ??= [])[0] = $f.camera_create_view.call(s0,0,0,$G.view_width_val,$G.view_height_val);
$B.view_enabled = true;
($B.view_visible ??= [])[0] = true;
$f.view_set_camera.call(s0,0,$B.view_camera);
$G.scaling = 2;
if ($t(($G.is_mobile_val))) { $G.scaling = 1; }
$f.window_set_min_height.call(s0,$G.view_height_val);
$f.window_set_min_width.call(s0,$G.view_width_val);
$F.scrWindowResize.call(s0);
}
};
$F.scrWindowResize = function(){ const s0 = this;
{
var ratio = ($f.window_get_width.call(s0) / $f.window_get_height.call(s0));
if ($t(((((!($t($f.is_real.call(s0,ratio)))) || (ratio <= 0)) || (ratio == Infinity))))) { return; }
var raw_width = $G.view_width_val;
var raw_height = $G.view_height_val;
raw_width = $f.round.call(s0,(raw_height * ratio));
if ($t(((raw_width & 1)))) { (raw_width++); }
if ($t(((raw_width < 640)))) { raw_width = 640; }
for (var i = 0; $t($f.room_exists.call(s0,i)); (i++)) {
$f.room_set_width.call(s0,i,raw_width);
$f.room_set_height.call(s0,i,raw_height);
}
$B.room_width = raw_width;
$B.room_height = raw_height;
$f.camera_set_view_border.call(s0,$B.view_camera,raw_width,raw_height);
$f.camera_set_view_size.call(s0,$B.view_camera,raw_width,raw_height);
$f.surface_resize.call(s0,$B.application_surface,(raw_width * $G.scaling),(raw_height * $G.scaling));
$f.display_set_gui_size.call(s0,(raw_width * 2),(raw_height * 2));
for (var i = 0; (i <= 1); (i++)) { $F.room_set_view.call(s0,i,0,1,0,0,raw_width,raw_height,0,0,(raw_width * $G.scaling),(raw_height * $G.scaling),0,0,0,0,(-(4))); }
$G.view_width_val = raw_width;
$G.view_height_val = raw_height;
}
};
// gml_GlobalScript_scr_add_hearts.gml
$F.scr_add_hearts = function(arg0){ const s0 = this;
{
$G.hearts = $f.min.call(s0,($G.hearts + arg0),$G.heartsMax);
}
};
$F.scr_add_money = function(arg0){ const s0 = this;
{
$G.money = $f.min.call(s0,($G.money + arg0),$G.moneyMax);
}
};
// gml_GlobalScript_scr_bestiary_increment_kill.gml
$F.scr_bestiary_increment_kill = function(arg0){ const s0 = this;
{
if ($t((($G.challengeType != 0)))) { return; }
var arr = $oi(14).enemykillcount;
var desc = $oi(14).unlockedenemydescription;
var key = ("unlockedenemydescription" + $f.string.call(s0,arg0));
($G.killedEnemies++);
if ($t((($f.array_length.call(s0,arr) < arg0)))) { return; }
if ($t(($F.__is_undefined_override.call(s0,arr[arg0])))) { (arr ??= [])[arg0] = 0; }
(arr[arg0]++);
($oi(14).unlockedenemydescription ??= [])[arg0] = true;
$F.save_data.call(s0,key,true);
}
};
// gml_GlobalScript_scr_check_greed_eye.gml
$F.scr_check_greed_eye = function(arg0){ const s0 = this;
{
for (const s1 of $with(s0, ((15/*o_control*/)))) { return ($t($F.check_item.call(s1,true,(8))) && ($F.array_indexof.call(s1,s1.babyUsedLast,arg0) == (-(1)))); }
return false;
}
};
// gml_GlobalScript_scr_deck_size.gml
$F.scr_deck_size = function(){ const s0 = this;
{
return $f.ds_list_size.call(s0,$oi(15).availablebabies);
}
};
$F.scr_count_possible_babies = function(){ const s0 = this;
{
return $f.ds_list_size.call(s0,$oi(15).availablebabies);
}
};
$F.scr_count_curses = function(){ const s0 = this;
{
return $f.ds_list_size.call(s0,$oi(15).mycurses);
}
};
$F.scr_list_shuffle_pop = function(arg0){ const s0 = this;
{
if ($t(((!($t($f.ds_list_size.call(s0,arg0))))))) { return undefined; }
$f.ds_list_shuffle.call(s0,arg0);
var item = $f.ds_list_find_value.call(s0,arg0,0);
$f.ds_list_delete.call(s0,arg0,0);
return item;
}
};
// gml_GlobalScript_scr_draw_outside_darkness.gml
$F.scr_draw_outside_darkness = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((16/*o_background*/)))) {
if ($t((s1.drawdarkness))) {
var w = $f.sprite_get_width.call(s1,s1.level_sprite);
var h = $f.sprite_get_height.call(s1,s1.level_sprite);
$f.draw_set_color.call(s1,(0));
$f.draw_sprite_ext.call(s1,(330/*level_spawn_area_darkness*/),0,(w - 190),0,1,h,0,(16777215),1);
$f.draw_rectangle.call(s1,w,0,$B.room_width,$B.room_height,false);
$f.draw_set_color.call(s1,(16777215));
}
}
}
};
// gml_GlobalScript_scr_minecart_control.gml
$F.scr_minecart_control = function(arg0 = 22){ const s0 = this;
{
if ($t(((($t($f.mouse_check_button_pressed.call(s0,(1))) && $t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0))) && (!($t(s0.touchedByMouse))))))) {
$F.s_play.call(s0,(49/*s_minecart1*/),0.8,1);
s0.touchedByMouse = true;
}
if ($t((s0.touchedByMouse))) {
$f.ds_grid_clear.call(s0,$G.level_grid,0);
var height = $f.ds_grid_height.call(s0,$G.level_grid);
var inst = s0.id;
for (const s1 of $with(s0, ((72/*o_rail*/)))) {
var tile = $f.instance_place.call(s1,s1.x,s1.y,(67/*o_tile*/));
if ($t((($t($f.instance_exists.call(s1,tile)) && (!($t(tile.hp))))))) { tile = (-(4)); }
if ($t((((!($t(tile))) || (tile == inst))))) { $f.ds_grid_set.call(s1,$G.level_grid,$F.lgrid_x.call(s1),$F.lgrid_y.call(s1),true); }
}
var xx = $F.lgrid_x.call(s0,s0.actualX);
var yy = $F.lgrid_y.call(s0,s0.actualY);
var top = s0.actualY;
var bottom = s0.actualY;
if ($t(((!($t($F.instance_is.call(s0,s0,(17/*o_spot*/)))))))) { (yy--); }
$f.ds_grid_set.call(s0,$G.level_grid,xx,yy,5);
var i = 0;
var _y = (yy - 1);
while ($t(((_y >= 0)))) {
if ($t(((((_y < 0) || (_y > height)) || (!($t($f.ds_grid_get.call(s0,$G.level_grid,xx,_y)))))))) { break; }
top -= 45;
(_y--);
}
i = 0;
_y = (yy + 1);
while ($t(((_y < height)))) {
if ($t(((((_y < 0) || (_y > height)) || (!($t($f.ds_grid_get.call(s0,$G.level_grid,xx,_y)))))))) { break; }
bottom += 45;
(_y++);
}
s0.y = $f.clamp.call(s0,($G.cursory - arg0),(top - 22),(bottom + 7));
} else {
s0.x += ((((s0.actualX - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += ((((s0.actualY - s0.y)) * $F.gn.call(s0,0.1)));
}
}
};
// gml_GlobalScript_scr_options_update.gml
$F.scr_options_update = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((14/*o_overgame*/)))) {
$G.language = $F.load_data_global.call(s1,"language","unset");
$G.volumeMusic = $F.load_data_global.call(s1,"volumeMusic",1);
$G.volumeSound = $F.load_data_global.call(s1,"volumeSound",1);
$G.musicSpeed = $F.load_data_global.call(s1,"musicSpeed",true);
$G.flashingEffects = $F.load_data_global.call(s1,"flashingEffects",true);
$G.autoPause = $F.load_data_global.call(s1,"autoPause",true);
$G.cardStyle = $F.load_data_global.call(s1,"cardStyle",0);
$G.fastMode = $F.load_data_global.call(s1,"fastMode",false);
$G.fullscreen = $F.load_data_global.call(s1,"fullscreen",false);
$G.pillPreview = $F.load_data_global.call(s1,"pillPreview",false);
$G.updateChecker = $F.load_data_global.call(s1,"updateChecker",true);
if ($t((($G.volumeMusic > 1)))) { $G.volumeMusic = $F.save_data_global.call(s1,"volumeMusic",1); }
if ($t((($G.volumeSound > 1)))) { $G.volumeSound = $F.save_data_global.call(s1,"volumeSound",1); }
if ($t(((s1.previousLanguage != (-(1)))))) {
if ($t(((s1.previousLanguage != $G.language)))) {
s1.previousLanguage = $G.language;
$F.locale_set.call(s1,$G.language);
}
} else {
s1.previousLanguage = $G.language;
}
$f.window_set_fullscreen.call(s1,$G.fullscreen);
}
}
};
// gml_GlobalScript_scr_stop_minecarts.gml
$F.scr_stop_minecarts = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((17/*o_spot*/)))) { $f.event_perform.call(s1,(6),(56)); }
for (const s1 of $with(s0, ((23/*o_baby*/)))) { $f.event_perform.call(s1,(6),(56)); }
}
};
// gml_GlobalScript_set_poison.gml
$F.set_poison = function(arg0){ const s0 = this;
{
s0.poisontick = arg0;
s0.poisoned = (arg0 * 60);
s0.poisonhittimer = 1.4;
s0.hp -= 10;
$F.s_play.call(s0,(68/*s_poison*/),1.05,1.25);
}
};
// gml_GlobalScript_setup_basic_deck.gml
$F.setup_basic_deck = function(){ const s0 = this;
{
for (s0.i = 2; (s0.i < 6); s0.i += 1) { $f.ds_list_add.call(s0,$oi(15).mybabies,s0.i); }
}
};
// gml_GlobalScript_setup_deck.gml
$F.setup_deck = function(arg0){ const s0 = this;
{
if ($t(((((($f.ds_list_size.call(s0,$oi(15).availablebabies) > $G.maxbabies) && (arguments[0] != 3)) && (arguments[0] != 7)) && (arguments[0] != 11))))) {
$oi(16).timer = 30;
$oi(16).choosencards = false;
$f.ds_list_clear.call(s0,$oi(15).mybabies);
$G.disposableCards = false;
$G.fallingresource = "hearts";
} else {
$oi(16).timer = (-(110));
$oi(16).choosencards = true;
if ($t(((((arguments[0] != 3) && (arguments[0] != 7)) && (arguments[0] != 11))))) {
if ($t(((($G.gameMode >= 0) && (!($t($G.fastMode))))))) {
var gamestart = $f.audio_play_sound.call(s0,(213/*s_gamestart*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
$f.ds_list_clear.call(s0,$oi(15).mybabies);
$F.setup_basic_deck.call(s0);
$G.disposableCards = false;
$G.fallingresource = "hearts";
} else {
$f.ds_list_clear.call(s0,$oi(15).mybabies);
$G.disposableCards = true;
$G.fallingresource = "cards";
}
}
}
};
// gml_GlobalScript_setup_pokeGo.gml
$F.setup_pokeGo = function(arg0){ const s0 = this;
{
$G.pokeGo = (-(1));
if ($t(($F.check_item.call(s0,1,4)))) {
if ($t((((arg0 <= 3) || (arg0 == 12))))) { $G.pokeGo = $f.choose.call(s0,10002,10009,10008); } else { if ($t(((arg0 <= 7)))) { $G.pokeGo = $f.choose.call(s0,10005,10007,10008); } else { if ($t(((arg0 <= 11)))) { $G.pokeGo = $f.choose.call(s0,10012,10016,10008); } } }
}
}
};
// gml_GlobalScript_shoot_arc.gml
$F.shoot_arc = function(arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7 = true,arg8 = true,arg9 = true,arg10){ const s0 = this;
{
var target = (-(4));
target = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,arg6,arg7,arg8,arg9,s0.id);
if ($t((((!($t(target))) && (arg6 == (23/*o_baby*/)))))) { target = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,(17/*o_spot*/),arg7,arg8,arg9,s0.id); }
if ($t((((!($t(target))) && (arg6 == (81/*o_enemy*/)))))) { target = $F.instance_target.call(s0,arg0,arg1,arg2,arg3,arg4,arg5,(67/*o_tile*/),arg7,arg8,arg9,s0.id); }
var a = $F.instance_create.call(s0,arg0,arg1,(90/*o_arc_shot*/));
if ($t(((target != (-(4)))))) {
a.furthestbaby = target;
var xx = target.x;
var yy = target.y;
if ($t(((target.object_index == (17/*o_spot*/))))) {
xx = (target.x + 22);
yy = (target.y + 33);
}
a.checkdist = $f.point_distance.call(s0,arg0,arg1,xx,yy);
a.checkdir = $f.point_direction.call(s0,arg0,arg1,xx,yy);
if ($t((($f.object_get_parent.call(s0,target.object_index) != (-(100)))))) { a.targettype = $f.object_get_parent.call(s0,target.object_index); } else { a.targettype = target.object_index; }
a.damage = arg10;
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t((s0.smart))) {
a.psychic = true;
a.image_blend = $f.make_colour_rgb.call(s0,248,65,208);
}
}
} else {
a.checkdist = $f.point_distance.call(s0,arg0,arg1,arg4,arg1);
a.checkdir = $f.point_direction.call(s0,arg0,arg1,arg4,arg1);
}
return a;
}
};
// gml_GlobalScript_shoot_tear.gml
$F.shoot_tear = function(arg0,arg1,arg2,arg3,arg4,arg5 = (-(20))){ const s0 = this;
{
var p = $F.instance_create.call(s0,(s0.x + ((6 * s0.image_xscale))),(s0.y + arg5),(20/*tear_normal*/));
var obj = s0.object_index;
p.direction = arg0;
p.speed = $F.gn.call(s0,arg2);
p.creator = s0.id;
if ($t(($F.instance_is.call(s0,s0,(23/*o_baby*/))))) {
var babybehind = $f.collision_rectangle.call(s0,(s0.x - 50),(s0.y - 5),(s0.x + 5),(s0.y + 5),(23/*o_baby*/),false,true);
if ($t(((arg4 != 6)))) {
var crisp = ($t($F.instance_is.call(s0,babybehind,(50/*o_baby_CrispyBaby*/))) && (!($t(babybehind.extinguished))));
if ($t(((($t((((obj == (50/*o_baby_CrispyBaby*/)) && (!($t(s0.extinguished)))))) || $t((((obj == (39/*o_baby_RainbowBaby*/)) && (s0.shoottype == 28))))) || $t((((obj == (35/*o_baby_MongoBaby*/)) && $t(crisp)))))))) { arg4 = 5; }
}
if ($t(((arg4 != 5)))) { p.dmg = (arg3 * s0.strong); } else { p.dmg = arg3; }
if ($t((s0.smart))) {
p.psychic = true;
if ($t(((arg4 != 5)))) { p.image_blend = $f.make_colour_rgb.call(s0,248,65,208); }
}
p.inScale = $f.sign.call(s0,s0.image_xscale);
} else {
p.dmg = arg3;
}
if ($t(((arg4 == 1)))) {
p.sprite_index = (135/*tear_red*/);
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (136/*tear_red_strong*/); }
}
} else { if ($t(((arg4 == 2)))) {
p.sprite_index = (137/*tear_frozen*/);
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (138/*tear_frozen_strong*/); }
}
p.dependsondirection = true;
p.frozen = true;
p.hitsound = $f.choose.call(s0,(80/*s_tear_frozen_splash1*/),(81/*s_tear_frozen_splash2*/),(82/*s_tear_frozen_splash3*/));
} else { if ($t(((arg4 == 3)))) {
p.sprite_index = (139/*tear_steven*/);
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (140/*tear_steven_strong*/); }
}
p.lastanimatedframe = 7;
p.psychic = true;
p.image_speed = 0.5;
} else { if ($t(((arg4 == 4)))) {
p.sprite_index = (141/*tear_sharp*/);
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (142/*tear_sharp_strong*/); }
}
p.dependsondirection = true;
p.sharp = 3;
p.hitsound = (95/*s_tear_specter*/);
} else { if ($t(((arg4 == 5)))) {
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.blueFire = true; }
}
p.dependsondirection = true;
p.fiery = true;
p.hitsound = $f.choose.call(s0,(98/*s_tear_fiery_impact1*/),(99/*s_tear_fiery_impact2*/));
} else { if ($t(((arg4 == 7)))) {
p.sprite_index = (159/*tear_tornado*/);
p.hitsound = (103/*s_tear_tornado_hit*/);
p.image_speed = 0.33;
p.image_xscale = 0.5;
p.image_yscale = 0.5;
p.lastanimatedframe = 4;
} else { if ($t(((arg4 == 8)))) {
p.sprite_index = (133/*tear*/);
p.sharp = 3;
p.boomerang = 2;
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (134/*tear_strong*/); }
s0.myBoomerang = p.id;
p.boomerangOrigin = s0.id;
}
p.hitsound = (95/*s_tear_specter*/);
} else { if ($t(((arg4 == 9)))) {
p.sprite_index = (145/*tear_egg*/);
if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (146/*tear_egg_strong*/); }
}
p.hitsound = (115/*s_fly_impact*/);
p.image_xscale = 0.8;
p.image_yscale = 0.8;
} else { if ($t((($f.object_get_parent.call(s0,s0.object_index) == (23/*o_baby*/))))) {
if ($t(((s0.strong == 2)))) { p.sprite_index = (134/*tear_strong*/); }
} } } } } } } } }
if ($t(((arg1 == (-(1)))))) { p.actualdirection = arg0; } else { p.actualdirection = arg1; }
return p;
}
};
// gml_GlobalScript_spawn_enemy.gml
$F.spawn_enemy = function(arg0,arg1){ const s0 = this;
{
var type = (82/*o_gaper*/);
var toned = 2;
var tw = $oi(15).totalwaves;
if ($t((($G.loop == 2)))) { toned = 1.5; }
if ($t((($G.loop > 2)))) { toned = 1; }
if ($t(((((($oi(15).special_enemy[0] != (-(1))) && (tw >= ((7 - $f.floor.call(s0,($G.level / 4)))))) && ($f.instance_number.call(s0,$oi(15).special_enemy[0]) < (($f.ceil.call(s0,(tw / ((10 * toned)))) * $f.ceil.call(s0,($G.level / 4)))))) && ($f.irandom.call(s0,4) == 1))))) { type = $oi(15).special_enemy[0]; }
if ($t(((((($oi(15).special_enemy[1] != (-(1))) && (tw >= 12)) && ($f.instance_number.call(s0,$oi(15).special_enemy[1]) < (($f.ceil.call(s0,(tw / ((20 * toned)))) * $f.ceil.call(s0,($G.level / 4)))))) && ($f.irandom.call(s0,4) == 1))))) { type = $oi(15).special_enemy[1]; }
if ($t(((((($oi(15).special_enemy[2] != (-(1))) && (tw >= 22)) && ($f.instance_number.call(s0,$oi(15).special_enemy[2]) < (($f.ceil.call(s0,(tw / ((30 * toned)))) * $f.ceil.call(s0,($G.level / 4)))))) && ($f.irandom.call(s0,4) == 1))))) { type = $oi(15).special_enemy[2]; }
if ($t(((((($oi(15).special_enemy[3] != (-(1))) && (tw >= 32)) && ($f.instance_number.call(s0,$oi(15).special_enemy[3]) < (($f.ceil.call(s0,(tw / ((40 * toned)))) * $f.ceil.call(s0,($G.level / 4)))))) && ($f.irandom.call(s0,4) == 1))))) { type = $oi(15).special_enemy[3]; }
if ($t(((((($oi(15).special_enemy[4] != (-(1))) && (tw >= 42)) && ($f.instance_number.call(s0,$oi(15).special_enemy[4]) < (($f.ceil.call(s0,(tw / ((50 * toned)))) * $f.ceil.call(s0,($G.level / 4)))))) && ($f.irandom.call(s0,4) == 1))))) { type = $oi(15).special_enemy[4]; } else { if ($t((((($f.irandom.call(s0,4) == 1) && ($G.level < 4)) && (tw > 3))))) { type = (83/*o_fly*/); } }
return $F.instance_create.call(s0,arg0,arg1,type);
}
};
// gml_GlobalScript_spawn_waves.gml
$F.spawn_waves = function(){ const s0 = this;
{
if ($t(((((s0.totalwaves % 10)) == 0)))) {
for (let $r1 = 0, $r1n = ($f.max.call(s0,1,($G.loop - 2))); $r1 < $r1n; $r1++) { $F.instance_create.call(s0,s0.x,s0.y,(22/*wave_spawner*/)); }
if ($t(((((s0.totalwaves >= 20) && ($G.bossLevel == "")) && (!($t($G.noProps))))))) { $F.instance_create.call(s0,s0.x,s0.y,(108/*prop_spawner*/)); }
return;
}
var rpt = 1;
if ($t((((!($t($G.onePerWave))) && ($G.loop > 1))))) { rpt += $f.min.call(s0,(4 + $G.loop),$f.floor.call(s0,(s0.totalwaves / 5))); }
for (let $r2 = 0, $r2n = (rpt); $r2 < $r2n; $r2++) {
var en = $F.spawn_enemy.call(s0,((s0.x + 686) + $f.random.call(s0,30)),(((s0.y + 40) + 45) + (($F.get_safe_lane.call(s0,$f.irandom.call(s0,5)) * 45))));
if ($t((($G.challengeType == 1)))) {
en.ifoundspeed = true;
en.canBeChampion = false;
}
}
}
};
// gml_GlobalScript_sped.gml
$F.sped = function(arg0,arg1){ const s0 = this;
{
if ($t((arg1))) {
if ($t(((s0.webbed > 1)))) { arg0 *= 0.625; }
}
if ($t((s0.frozen))) {
if ($t(((s0.frozen <= 6)))) { arg0 *= 0.475; } else { arg0 = 0; }
}
if ($t((s0.ifoundspeed))) { arg0 *= 2; }
return $F.gn.call(s0,(arg0 * ((1 + ((s0.ifoundspeed * 0.1125))))));
}
};
// gml_GlobalScript_sprite_save_striped.gml
$F.sprite_save_striped = function(arg0,arg1){ const s0 = this;
{
var numbs = $f.sprite_get_number.call(s0,arg0);
var w = $f.sprite_get_width.call(s0,arg0);
var h = $f.sprite_get_height.call(s0,arg0);
var surf = $f.surface_create.call(s0,(w * numbs),h);
var wstrip = (w * numbs);
var frame = 0;
var xoff = $f.sprite_get_xoffset.call(s0,arg0);
var yoff = $f.sprite_get_yoffset.call(s0,arg0);
$f.surface_set_target.call(s0,surf);
for (var xx = 0; (xx < wstrip); xx += w) { $f.draw_sprite.call(s0,arg0,(frame++),(xx + xoff),yoff); }
$f.surface_reset_target.call(s0);
$f.surface_save.call(s0,surf,arg1);
$f.surface_free.call(s0,surf);
}
};
// gml_GlobalScript_start_new_level.gml
$F.start_new_level = function(arg0 = (-(1)),arg1 = $G.loop){ const s0 = this;
{
$oi(16).scale = 1.25;
$oi(16).alpha = 1;
$oi(16).readysetcry = 0;
$oi(16).timercards = 0;
$oi(16).scrollscreentoshowmonster = 180;
if ($t(((arg0 == (-(1)))))) {
if ($t((($G.level > 0)))) {
if ($t(((((($G.level != 3) && ($G.level != 7)) && ($G.level != 11)) && ($G.bossLevel == ""))))) {
for (let $r1 = 0, $r1n = ($G.options); $r1 < $r1n; $r1++) { $f.ds_list_delete.call(s0,$oi(15).possiblebabies,0); }
} else { if ($t((($G.bossLevel != "")))) {
$f.ds_list_delete.call(s0,$oi(15).possibleitemsTier2,0);
for (let $r2 = 0, $r2n = ((1 + $f.ceil.call(s0,($G.level / 4)))); $r2 < $r2n; $r2++) { $f.ds_list_delete.call(s0,$oi(15).possibleitemsTier1,0); }
} }
} else { if ($t(((($G.gameMode == 0) || ($G.gameMode == 1))))) {
if ($t((($G.item_edensblessing > 0)))) {
var edenBaby = $f.ds_list_find_value.call(s0,$oi(15).possiblebabies,0);
$f.ds_list_add.call(s0,$oi(15).availablebabies,edenBaby);
$F.unlock_baby_desc.call(s0,edenBaby);
$f.ds_list_delete.call(s0,$oi(15).possiblebabies,0);
$f.ds_list_add.call(s0,$oi(15).mypills,(-(1)));
$G.item_edensblessing = $F.save_data.call(s0,"edensblessing",0);
}
} }
$f.ds_list_delete.call(s0,$oi(15).myitemsTier1,$f.ds_list_find_index.call(s0,$oi(15).myitemsTier1,13));
}
$G.gSpeed = 1;
$G.gSpeedSmooth = 1;
if ($t((($G.gameMode == 1)))) {
if ($t((($G.level == 0)))) { $G.loop = 2; }
$G.hardmode = true;
}
for (const s1 of $with(s0, ((15/*o_control*/)))) { $F.update_special_cast.call(s1); }
$F.setup_pokeGo.call(s0,($t(((arg0 == (-(1))))) ? $G.level : ((arg0 - 1))));
$F.save_run.call(s0);
if ($t((($G.gameMode == (-(1)))))) { $F.load_run.call(s0); }
for (s0.j = 0; (s0.j < $f.ds_list_size.call(s0,$oi(15).availablebabies)); s0.j += 1) {
var repeatingBaby = $f.ds_list_find_index.call(s0,$oi(15).possiblebabies,$f.ds_list_find_value.call(s0,$oi(15).availablebabies,s0.j));
if ($t(((repeatingBaby != (-(1)))))) { $f.ds_list_delete.call(s0,$oi(15).possiblebabies,repeatingBaby); }
}
$F.setup_deck.call(s0,($t(((arg0 == (-(1))))) ? $G.level : ((arg0 - 1))));
if ($t((($G.gameMode <= (-(2)))))) { $G.gameMode += 3; }
$F.challengeRules.call(s0);
$oi(16).music_choice = (-(1));
$oi(15).wavetimer = (-((((60 + ((10 * $G.level))) + $f.irandom.call(s0,90)))));
if ($t((($G.challengeType == 6)))) { $oi(15).wavetimer = (-(180)); }
$oi(15).totalwaves = 0;
$G.bossLevel = "";
if ($t(((arg0 == (-(1)))))) {
if ($t((($G.level < 12)))) {
$G.level += 1;
} else {
$G.level = 1;
$G.loop += 1;
if ($t((($G.loop > $oi(14).loopRecord)))) { $F.save_data.call(s0,"loopRecord",$G.loop); }
$G.seed = $f.randomize.call(s0);
$G.noChads = true;
$G.noMinecarts = true;
$G.noActives = true;
}
} else {
$G.level = arg0;
$G.loop = arg1;
}
if ($t((($G.level == 4)))) { $G.bossLevel = $f.object_get_name.call(s0,(98/*o_mega_plum*/)); }
if ($t((($G.level == 8)))) { $G.bossLevel = $f.object_get_name.call(s0,(100/*o_ragdoll*/)); }
if ($t((($G.level == 12)))) { $G.bossLevel = $f.object_get_name.call(s0,(103/*o_middle_horn*/)); }
if ($t((($G.loop > 1)))) { $G.hardmode = true; }
if ($t((($G.level < 5)))) { $oi(16).level_sprite = (321/*level1_back*/); } else { if ($t((($G.bossLevel == "o_ragdoll")))) { $oi(16).level_sprite = (323/*level2_back_boss*/); } else { if ($t((($G.bossLevel == "o_middle_horn")))) { $oi(16).level_sprite = (325/*level3_back_boss*/); } else { if ($t((($G.level < 9)))) { $oi(16).level_sprite = (322/*level2_back*/); } else { $oi(16).level_sprite = (324/*level3_back*/); } } } }
$G.maxwaves = $F.get_wave_count.call(s0,$G.level);
for (s0.i = 0; (s0.i < 8); s0.i += 1) { ($oi(15).milestone ??= [])[s0.i] = false; }
for (const s1 of $with(s0, ((15/*o_control*/)))) { $F.update_special_enemies.call(s1); }
for (const s1 of $with(s0, ((16/*o_background*/)))) { $F.update_starting_enemies.call(s1); }
$oi(15).level_started = false;
$oi(15).level_finished = false;
$oi(15).danger = false;
$oi(15).layered = 0;
$oi(15).music1 = (-(1));
$oi(15).music2 = (-(1));
$oi(15).swarmloop = (-(1));
$oi(15).swarmlooplayer = 0;
$oi(15).startalpha = 1;
$oi(15).acidBabies = 0;
$oi(15).salvation = $F.check_item.call(s0,1,5);
if ($t((($G.fallingresource == "cards")))) { $oi(15).hearttimer = 115; }
$G.hearts = (((((50 - ((50 * $F.check_curse.call(s0,3))))) + ((50 * $F.check_item.call(s0,0,5)))) + ((50 * (($G.challengeType == 5))))) + ((150 * (($G.challengeType == 6)))));
$G.maxpills = (3 + $F.check_item.call(s0,0,2));
$G.maxbabies = (4 + $F.check_item.call(s0,1,2));
$G.options = (3 + $F.check_item.call(s0,0,6));
if ($t(($G.hardmode))) { $G.heartsMax = 600; }
$f.audio_stop_sound.call(s0,(226/*mus_calm*/));
$f.audio_stop_sound.call(s0,(227/*mus_shop*/));
$f.random_set_seed.call(s0,($G.seed + $G.level));
}
};
// gml_GlobalScript_text.gml
$F.text = function(arg0,arg1,arg2,arg3 = $f.draw_get_color.call(this),arg4 = $f.draw_get_alpha.call(this),arg5 = 1){ const s0 = this;
{
arg2 = $f.string_hash_to_newline.call(s0,arg2);
$f.draw_set_color.call(s0,1579032);
$f.draw_set_alpha.call(s0,arg4);
$f.draw_text_transformed.call(s0,(arg0 + 2),arg1,arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,(arg0 - 2),arg1,arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,arg0,(arg1 + 2),arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,arg0,(arg1 - 2),arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,(arg0 + 1),(arg1 + 1),arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,(arg0 - 1),(arg1 + 1),arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,(arg0 + 1),(arg1 - 1),arg2,arg5,arg5,0);
$f.draw_text_transformed.call(s0,(arg0 - 1),(arg1 - 1),arg2,arg5,arg5,0);
$f.draw_set_color.call(s0,arg3);
$f.draw_text_transformed.call(s0,arg0,arg1,arg2,arg5,arg5,0);
$f.draw_set_alpha.call(s0,1);
}
};
// gml_GlobalScript_unlock_baby_desc.gml
$F.unlock_baby_desc = function(arg0){ const s0 = this;
{
if ($t(((!($t($oi(14).unlockedbabydescription[arg0])))))) { ($oi(14).unlockedbabydescription ??= [])[arg0] = $F.save_data.call(s0,("unlockedbabydescription" + $f.string.call(s0,arg0)),true); }
}
};
// gml_GlobalScript_unlock_enemy_desc.gml
$F.unlock_enemy_desc = function(arg0){ const s0 = this;
{
if ($t(((!($t($oi(14).unlockedenemydescription[arg0])))))) { ($oi(14).unlockedenemydescription ??= [])[arg0] = $F.save_data.call(s0,("unlockedenemydescription" + $f.string.call(s0,arg0)),true); }
}
};
// gml_GlobalScript_unlock_item_desc.gml
$F.unlock_item_desc = function(arg0,arg1){ const s0 = this;
{
for (const s1 of $with(s0, ((14/*o_overgame*/)))) {
if ($t(((arg0 == 0)))) {
if ($t(((!($t(s1.unlockeditem1description[arg1])))))) { (s1.unlockeditem1description ??= [])[arg1] = $F.save_data.call(s1,("unlockeditem1description" + $f.string.call(s1,arg1)),true); }
} else { if ($t(((arg0 == 1)))) {
if ($t(((!($t(s1.unlockeditem2description[arg1])))))) { (s1.unlockeditem2description ??= [])[arg1] = $F.save_data.call(s1,("unlockeditem2description" + $f.string.call(s1,arg1)),true); }
} else { if ($t(((arg0 == 2)))) {
if ($t(((!($t(s1.unlockeditemActivedescription[arg1])))))) { (s1.unlockeditemActivedescription ??= [])[arg1] = $F.save_data.call(s1,("unlockeditemActivedescription" + $f.string.call(s1,arg1)),true); }
} } }
}
}
};
// gml_GlobalScript_update_baby_speed.gml
$F.update_baby_speed = function(){ const s0 = this;
{
s0.baby_speed = (s0.baby_speed_normal + (((s0.baby_speed_normal * 0.33) * s0.excited)));
}
};
// gml_GlobalScript_update_cards.gml
$F.update_cards = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t((((s1.type >= 2) && (s1.type < 1000))))) { $f.instance_destroy.call(s1); }
}
var ds = $f.ds_list_size.call(s0,$oi(15).mybabies);
if ($t(((($G.pokeGo != (-(1))) && ($G.fallingresource == "hearts"))))) { (ds++); }
for (var i = 0; (i < ds); (i++)) {
var tp = $f.ds_list_find_value.call(s0,$oi(15).mybabies,i);
if ($t((((ds > $f.ds_list_size.call(s0,$oi(15).mybabies)) && (i == ((ds - 1))))))) { tp = $G.pokeGo; }
var offset = 0;
if ($t(((tp >= 1000)))) { offset = 22; }
var xx = offset;
var yy = ((((((($B.room_height / 2)) + ((i * 45)))) - ((ds * 22)))) + offset);
var c = $F.instance_create.call(s0,xx,yy,(18/*o_card*/));
c.type = tp;
if ($t(((tp >= 1000)))) {
c.image_index = (tp - 1000);
c.sprite_index = (7/*ui_item_active*/);
} else {
c.image_index = (tp - 1);
}
if ($t(($G.disposableCards))) {
for (const s1 of $with(s0, (c))) {
s1.price = 0;
s1.charge_max = 0;
s1.charge = 0;
s1.disposable = true;
}
} else {
c.price = $F.get_baby_data.call(s0,"price",tp);
if ($t((((tp >= 2) && (tp < 1000))))) {
if ($t(($F.scr_check_greed_eye.call(s0,tp)))) { c.price = $f.clamp.call(s0,($F.get_baby_data.call(s0,"price",tp) - 25),0,c.price); }
}
c.charge_max = $F.get_baby_data.call(s0,"charge",tp);
c.charge = $F.get_baby_data.call(s0,"charge_status",tp);
}
c.card_slot = (i + 1);
if ($t((($G.mouse_type != 0)))) { c.alpha = 1; }
}
$G.lastclickedcard = (-(1));
$G.lastclickedpill = (-(1));
}
};
// gml_GlobalScript_update_cards_call.gml
$F.update_cards_call = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t((((s1.type == $G.mouse_type) && (s1.card_slot == $G.lastclickedcard))))) {
if ($t(((($G.mouse_type >= 1000) && ($G.mouse_type < 10000))))) { $G.noActives = false; }
$G.hearts -= s1.price;
if ($t((s1.disposable))) {
$f.ds_list_delete.call(s1,$oi(15).mybabies,($G.lastclickedcard - 1));
$F.update_cards.call(s1);
} else {
s1.charge -= s1.charge_max;
}
}
}
for (const s1 of $with(s0, ((15/*o_control*/)))) { $f.event_user.call(s1,1); }
}
};
// gml_GlobalScript_update_pills.gml
$F.update_pills = function(){ const s0 = this;
{
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t(((s1.type <= (-(1)))))) { $f.instance_destroy.call(s1); }
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).mypills)); s0.i += 1) {
s0.c = $F.instance_create.call(s0,(90 + ((s0.i * 35))),315,(18/*o_card*/));
var tp = $f.ds_list_find_value.call(s0,$oi(15).mypills,s0.i);
if ($t((((tp == (-(2))) && $t($F.check_item.call(s0,1,3)))))) { tp = (-(3)); }
s0.c.type = tp;
s0.c.image_index = $F.pill_skin.call(s0,tp);
s0.c.sprite_index = (11/*ui_card_pills*/);
s0.c.price = 0;
s0.c.offset_type = 1;
s0.c.pill_slot = s0.i;
if ($t((($G.mouse_type != 0)))) { s0.c.alpha = 1; }
}
$G.lastclickedcard = (-(1));
$G.lastclickedpill = (-(1));
for (const s1 of $with(s0, ((15/*o_control*/)))) { $f.event_user.call(s1,1); }
}
};
// gml_GlobalScript_update_shootspeed.gml
$F.update_shootspeed = function(){ const s0 = this;
{
var bost = $f.round.call(s0,(s0.shootspeed / 2.3));
if ($t((($f.ceil.call(s0,$F.boost.call(s0,bost)) >= ((s0.shootspeed - 3)))))) { s0.timer = (s0.shootspeed - 3); } else { s0.timer = $f.ceil.call(s0,$F.boost.call(s0,bost)); }
}
};
// gml_GlobalScript_update_special_cast.gml
$F.update_special_cast = function(){ const s0 = this;
{
if ($t((($t($G.hardmode) || ($G.level >= 12))))) {
$G.en1_1 = $f.choose.call(s0,(92/*o_squirt*/),(102/*o_mrShy*/));
$G.en1_2 = $f.choose.call(s0,(91/*o_mulliboom*/),(3/*o_william*/));
$G.en1_3 = $f.choose.call(s0,(87/*o_biter*/),(85/*o_plum*/));
$G.en2_1 = $f.choose.call(s0,(89/*o_gurgle*/),(88/*o_hardhead*/));
$G.en2_2 = $f.choose.call(s0,(93/*o_stoner*/),(96/*o_hardy*/));
$G.en2_3 = (94/*o_null*/);
$G.en3_1 = (95/*o_freezer*/);
$G.en3_2 = (97/*o_whale*/);
$G.en3_3 = (97/*o_whale*/);
} else {
$G.en1_1 = $f.choose.call(s0,(84/*o_fatty*/),(86/*o_trite*/));
$G.en1_2 = $f.choose.call(s0,(92/*o_squirt*/),(102/*o_mrShy*/));
$G.en1_3 = $f.choose.call(s0,(91/*o_mulliboom*/),(3/*o_william*/));
$G.en2_1 = $f.choose.call(s0,(87/*o_biter*/),(85/*o_plum*/));
$G.en2_2 = $f.choose.call(s0,(89/*o_gurgle*/),(88/*o_hardhead*/));
$G.en2_3 = $f.choose.call(s0,(93/*o_stoner*/),(96/*o_hardy*/));
$G.en3_1 = (94/*o_null*/);
$G.en3_2 = (95/*o_freezer*/);
$G.en3_3 = (97/*o_whale*/);
}
}
};
// gml_GlobalScript_update_special_enemies.gml
$F.update_special_enemies = function(){ const s0 = this;
{
switch (($G.level)) {
case 1: {
s0.specials = 1;
(s0.special_enemy ??= [])[0] = $G.en1_1;
break;
}
case 2: {
s0.specials = 2;
(s0.special_enemy ??= [])[0] = $G.en1_1;
(s0.special_enemy ??= [])[1] = $G.en1_2;
break;
}
case 3: {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = $G.en1_1;
(s0.special_enemy ??= [])[1] = $G.en1_2;
(s0.special_enemy ??= [])[2] = $G.en1_3;
break;
}
case 5: {
s0.specials = 2;
(s0.special_enemy ??= [])[0] = $G.en1_2;
(s0.special_enemy ??= [])[1] = $G.en2_1;
break;
}
case 6: {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = $G.en1_2;
(s0.special_enemy ??= [])[1] = $G.en2_1;
(s0.special_enemy ??= [])[2] = $G.en2_2;
break;
}
case 7: {
s0.specials = 4;
(s0.special_enemy ??= [])[0] = $G.en1_2;
(s0.special_enemy ??= [])[1] = $G.en2_1;
(s0.special_enemy ??= [])[2] = $G.en2_2;
(s0.special_enemy ??= [])[3] = $G.en2_3;
break;
}
case 9: {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = $G.en1_3;
(s0.special_enemy ??= [])[1] = $G.en2_2;
(s0.special_enemy ??= [])[2] = $G.en3_1;
break;
}
case 10: {
s0.specials = 4;
(s0.special_enemy ??= [])[0] = $G.en1_3;
(s0.special_enemy ??= [])[1] = $G.en2_2;
(s0.special_enemy ??= [])[2] = $G.en3_1;
(s0.special_enemy ??= [])[3] = $G.en3_2;
break;
}
case 11: {
s0.specials = 5;
(s0.special_enemy ??= [])[0] = $G.en1_3;
(s0.special_enemy ??= [])[1] = $G.en2_2;
(s0.special_enemy ??= [])[2] = $G.en3_1;
(s0.special_enemy ??= [])[3] = $G.en3_2;
(s0.special_enemy ??= [])[4] = $G.en3_3;
break;
}
default: {
s0.specials = 1;
(s0.special_enemy ??= [])[0] = (84/*o_fatty*/);
break;
}
}
if ($t((($G.challengeType == 1)))) {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = (84/*o_fatty*/);
(s0.special_enemy ??= [])[1] = (92/*o_squirt*/);
(s0.special_enemy ??= [])[2] = (91/*o_mulliboom*/);
}
if ($t((($G.challengeType == 2)))) {
s0.specials = 2;
(s0.special_enemy ??= [])[0] = (82/*o_gaper*/);
(s0.special_enemy ??= [])[1] = (82/*o_gaper*/);
}
if ($t((($G.challengeType == 3)))) {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = (91/*o_mulliboom*/);
(s0.special_enemy ??= [])[1] = (88/*o_hardhead*/);
(s0.special_enemy ??= [])[2] = (95/*o_freezer*/);
}
if ($t((($G.challengeType == 5)))) {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = (86/*o_trite*/);
(s0.special_enemy ??= [])[1] = (84/*o_fatty*/);
(s0.special_enemy ??= [])[2] = (93/*o_stoner*/);
}
if ($t((($G.challengeType == 6)))) {
s0.specials = 3;
(s0.special_enemy ??= [])[0] = (86/*o_trite*/);
(s0.special_enemy ??= [])[1] = (88/*o_hardhead*/);
(s0.special_enemy ??= [])[2] = (96/*o_hardy*/);
}
for (s0.i = 0; (s0.i < s0.specials); s0.i += 1) {
if ($t(((s0.special_enemy[s0.i] == (82/*o_gaper*/))))) { (s0.special_sprite ??= [])[s0.i] = $f.choose.call(s0,(208/*o_gaper_happy_idle*/),(206/*o_gaper_idle2*/),(207/*o_gaper_idle3*/)); } else { (s0.special_sprite ??= [])[s0.i] = $f.asset_get_index.call(s0,($f.object_get_name.call(s0,s0.special_enemy[s0.i]) + $f.string.call(s0,"_idle"))); }
}
for (s0.i = s0.specials; (s0.i < 5); s0.i += 1) { (s0.special_enemy ??= [])[s0.i] = (-(1)); }
}
};
// gml_GlobalScript_update_starting_enemies.gml
$F.update_starting_enemies = function(){ const s0 = this;
{
s0.levellimit = $G.level;
if ($t((($G.level > 9)))) { s0.levellimit = 9; }
s0.maxenemies = ((3 + s0.levellimit) + $oi(15).specials);
$f.ds_list_clear.call(s0,$oi(16).enemiestodraw);
for (s0.i = 0; (s0.i < s0.maxenemies); s0.i += 1) {
if ($t(((s0.i < ((s0.maxenemies - $oi(15).specials)))))) {
if ($t((($G.level < 4)))) { $f.ds_list_add.call(s0,$oi(16).enemiestodraw,$f.choose.call(s0,(206/*o_gaper_idle2*/),(207/*o_gaper_idle3*/),(208/*o_gaper_happy_idle*/),(213/*o_fly_idle*/))); } else { $f.ds_list_add.call(s0,$oi(16).enemiestodraw,$f.choose.call(s0,(206/*o_gaper_idle2*/),(207/*o_gaper_idle3*/),(208/*o_gaper_happy_idle*/))); }
} else {
$f.ds_list_add.call(s0,$oi(16).enemiestodraw,$oi(15).special_sprite[(s0.i - ((s0.maxenemies - $oi(15).specials)))]);
}
(s0.enemyx ??= [])[s0.i] = (658 + $f.random.call(s0,130));
(s0.enemyy ??= [])[s0.i] = ((70 + ((s0.i * ((250 / s0.maxenemies))))) + $f.random_range.call(s0,(-(6)),6));
(s0.enemyindex ??= [])[s0.i] = $f.irandom.call(s0,3);
(s0.enemyspeed ??= [])[s0.i] = $f.random_range.call(s0,0.075,0.125);
}
$f.ds_list_shuffle.call(s0,$oi(16).enemiestodraw);
}
};
// gml_GlobalScript_update_starting_spots.gml
$F.update_starting_spots = function(){ const s0 = this;
{
$f.random_set_seed.call(s0,$G.seed);
$oi(15).levelBorder = 630;
if ($t(((!($t($G.noSpots)))))) {
var basesize = 10;
var size = basesize;
if ($t((($G.bossLevel == "o_mega_plum")))) { size = 7; }
if ($t((($G.bossLevel == "o_ragdoll")))) { size = 5; }
if ($t((($G.bossLevel == "o_middle_horn")))) { size = 3; }
$oi(15).levelBorder = (180 + ((size * 45)));
for (s0.i = 0; (s0.i < basesize); s0.i += 1) {
for (s0.j = 0; (s0.j < 6); s0.j += 1) {
if ($t(((((($G.level == 2) && ($f.irandom.call(s0,12) == 0)) && (((180 + ((s0.i * 45)))) > 405)) && ($G.challengeType == 0))))) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(68/*o_poop*/));
} else { if ($t((((((($G.level == 3) && ($f.irandom.call(s0,9) == 0)) && (((180 + ((s0.i * 45)))) < 405)) && (((180 + ((s0.i * 45)))) > 225)) && ($G.challengeType == 0))))) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(68/*o_poop*/));
} else { if ($t(((((($G.level == 6) && ($f.irandom.call(s0,15) == 0)) && (((180 + ((s0.i * 45)))) > 405)) && ($G.challengeType == 0))))) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(69/*o_sorbet*/));
} else { if ($t(((((($G.level == 7) && ($f.irandom.call(s0,11) == 0)) && (((180 + ((s0.i * 45)))) > 315)) && ($G.challengeType == 0))))) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + ((s0.i * 45))) + 22),(((s0.y + 45) + ((s0.j * 45))) + 33),(69/*o_sorbet*/));
} else { if ($t(((s0.i < size)))) {
$F.instance_create.call(s0,((s0.x + 180) + ((s0.i * 45))),((s0.y + 45) + ((s0.j * 45))),(17/*o_spot*/));
} else {
$F.instance_create.call(s0,((s0.x + 180) + ((s0.i * 45))),((s0.y + 45) + ((s0.j * 45))),(6/*o_spot_grid*/));
} } } } }
}
}
if ($t((($t(((($G.level >= 5) && ($G.level <= 7)))) && ($G.challengeType == 0))))) {
var carttype = $f.choose.call(s0,0,1,2);
if ($t((((carttype == 0) && ($G.level < 7))))) {
var rx = $f.choose.call(s0,0,45,90);
for (s0.i = 0; (s0.i < 4); s0.i += 1) {
s0.a = $F.instance_create.call(s0,((((s0.x + 180) + 45) + 22) + rx),(((s0.y + 90) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),((s0.y + 90) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((225 + rx))) && (s1.y == ((90 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
if ($t((($f.irandom.call(s0,5) < 2)))) {
s0.sp = $F.instance_create.call(s0,((((s0.x + 180) + 45) + rx) + 22),(((s0.y + 90) + $f.choose.call(s0,0,45,90,135)) + 40),$f.choose.call(s0,(24/*o_baby_BBobby*/),(26/*o_baby_CubeofMeat*/),(27/*o_baby_BobsBrain*/)));
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 80) + 40);
s0.sp.bottomRail = ((($B.room_height - 125)) + 40);
} else {
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),((s0.y + 90) + $f.choose.call(s0,0,45,90,135)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 80);
s0.sp.bottomRail = ($B.room_height - 125);
}
}
if ($t((((carttype == 0) && ($G.level == 7))))) {
for (s0.i = 0; (s0.i < 4); s0.i += 1) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + 45) + 22),(((s0.y + 90) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((s0.x + 180) + 45),((s0.y + 90) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == 225) && (s1.y == ((90 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + 135) + 22),(((s0.y + 90) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((s0.x + 180) + 135),((s0.y + 90) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == 315) && (s1.y == ((90 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
s0.sp = $F.instance_create.call(s0,((s0.x + 180) + 45),((s0.y + 90) + $f.choose.call(s0,0,45,90,135)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 80);
s0.sp.bottomRail = ($B.room_height - 125);
s0.sp = $F.instance_create.call(s0,((s0.x + 180) + 135),((s0.y + 90) + $f.choose.call(s0,0,45,90,135)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 80);
s0.sp.bottomRail = ($B.room_height - 125);
}
if ($t((((carttype == 1) && ($G.level < 7))))) {
var rx = $f.choose.call(s0,0,45,90);
var ry = $f.choose.call(s0,0,45,90,135);
for (s0.i = 0; (s0.i < 3); s0.i += 1) {
s0.a = $F.instance_create.call(s0,((((s0.x + 180) + 45) + 22) + rx),((((s0.y + 45) + ((s0.i * 45))) + 33) + ry),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),(((s0.y + 45) + ((s0.i * 45))) + ry),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((225 + rx))) && (s1.y == (((45 + ((s0.i * 45))) + ry))))))) { $f.instance_destroy.call(s1); }
}
}
if ($t((($f.irandom.call(s0,5) < 2)))) {
s0.sp = $F.instance_create.call(s0,((((s0.x + 180) + 45) + rx) + 22),((((s0.y + 45) + $f.choose.call(s0,0,45,90)) + ry) + 40),$f.choose.call(s0,(24/*o_baby_BBobby*/),(26/*o_baby_CubeofMeat*/),(27/*o_baby_BobsBrain*/)));
s0.sp.minecart = true;
s0.sp.topRail = (((s0.y + 35) + ry) + 40);
s0.sp.bottomRail = (((($B.room_height - 215)) + ry) + 40);
} else {
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),(((s0.y + 45) + $f.choose.call(s0,0,45,90)) + ry),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 35) + ry);
s0.sp.bottomRail = ((($B.room_height - 215)) + ry);
}
}
if ($t((((carttype == 1) && ($G.level == 7))))) {
var ry = $f.choose.call(s0,0,45,90,135);
var ry2 = $f.choose.call(s0,0,45,90,135);
for (s0.i = 0; (s0.i < 3); s0.i += 1) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + 45) + 22),((((s0.y + 45) + ((s0.i * 45))) + 33) + ry),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((s0.x + 180) + 45),(((s0.y + 45) + ((s0.i * 45))) + ry),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == 225) && (s1.y == (((45 + ((s0.i * 45))) + ry))))))) { $f.instance_destroy.call(s1); }
}
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + 135) + 22),((((s0.y + 45) + ((s0.i * 45))) + 33) + ry2),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((s0.x + 180) + 135),(((s0.y + 45) + ((s0.i * 45))) + ry2),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == 315) && (s1.y == (((45 + ((s0.i * 45))) + ry2))))))) { $f.instance_destroy.call(s1); }
}
}
s0.sp = $F.instance_create.call(s0,((s0.x + 180) + 45),(((s0.y + 45) + $f.choose.call(s0,0,45,90)) + ry),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 35) + ry);
s0.sp.bottomRail = ((($B.room_height - 215)) + ry);
s0.sp = $F.instance_create.call(s0,((s0.x + 180) + 135),(((s0.y + 45) + $f.choose.call(s0,0,45,90)) + ry2),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 35) + ry2);
s0.sp.bottomRail = ((($B.room_height - 215)) + ry2);
}
if ($t((((carttype == 2) && ($G.level < 7))))) {
var rx = $f.choose.call(s0,0,45,90);
var rx2 = $f.choose.call(s0,0,45,90);
for (s0.i = 0; (s0.i < 2); s0.i += 1) {
s0.a = $F.instance_create.call(s0,((((s0.x + 180) + 45) + 22) + rx),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),((s0.y + 45) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((225 + rx))) && (s1.y == ((45 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
s0.a = $F.instance_create.call(s0,((((s0.x + 180) + 45) + 22) + rx2),(((s0.y + 225) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + 45) + rx2),((s0.y + 225) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((225 + rx2))) && (s1.y == ((225 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),((s0.y + 45) + $f.choose.call(s0,0,45)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 35);
s0.sp.bottomRail = (s0.y + 100);
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + 45) + rx2),((s0.y + 45) + $f.choose.call(s0,180,225)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 215);
s0.sp.bottomRail = ($B.room_height - 80);
}
if ($t((((carttype == 2) && ($G.level == 7))))) {
var rx = $f.choose.call(s0,0,45,90);
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
s0.a = $F.instance_create.call(s0,((((s0.x + 180) + 45) + 22) + rx),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),((s0.y + 45) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((225 + rx))) && (s1.y == ((45 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
if ($t((($f.irandom.call(s0,5) < ((2 + $G.hardmode)))))) {
s0.sp = $F.instance_create.call(s0,((((s0.x + 180) + 45) + rx) + 22),(((s0.y + 45) + $f.choose.call(s0,45,90,135,180)) + 33),(68/*o_poop*/));
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 35) + 33);
s0.sp.bottomRail = ((($B.room_height - 80)) + 33);
} else { if ($t((($f.irandom.call(s0,3) < ((1 + $G.hardmode)))))) {
s0.sp = $F.instance_create.call(s0,((((s0.x + 180) + 45) + rx) + 22),(((s0.y + 45) + $f.choose.call(s0,45,90,135,180)) + 40),(54/*o_baby_LostSoul*/));
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 35) + 40);
s0.sp.bottomRail = ((($B.room_height - 80)) + 40);
} else {
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + 45) + rx),((s0.y + 45) + $f.choose.call(s0,45,90,135,180)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 35);
s0.sp.bottomRail = ($B.room_height - 80);
} }
}
}
if ($t((($G.bossLevel == "o_ragdoll")))) {
var carttype = $f.choose.call(s0,1,2);
if ($t(($G.hardmode))) { carttype = $f.choose.call(s0,0,1,2); }
for (s0.j = 0; (s0.j < 2); s0.j += 1) {
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
s0.a = $F.instance_create.call(s0,((((s0.x + 180) + 22) + ((s0.j * 90))) + ((carttype * 45))),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((s0.x + 180) + ((s0.j * 90))) + ((carttype * 45))),((s0.y + 45) + ((s0.i * 45))),(72/*o_rail*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == (((180 + ((s0.j * 90))) + ((carttype * 45))))) && (s1.y == ((45 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + ((s0.j * 90))) + ((carttype * 45))),((s0.y + 45) + $f.choose.call(s0,45,90,135,180)),(17/*o_spot*/));
s0.sp.minecart = true;
s0.sp.topRail = (s0.y + 35);
s0.sp.bottomRail = ($B.room_height - 80);
}
}
if ($t((($t(((($G.level >= 9) && ($G.level <= 11)))) && ($G.challengeType == 0))))) {
var carttype = $f.choose.call(s0,0,1,2);
var offset = (2 - ((11 - $G.level)));
var spaceout = 135;
if ($t((($G.loop == 2)))) { spaceout = 90; }
if ($t((($G.loop > 2)))) { spaceout = 45; }
if ($t(((carttype == 0)))) {
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
s0.a = $F.instance_create.call(s0,((((((s0.x + 180) + 270)) - ((offset * 90)))) + 22),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((((s0.x + 180) + 270)) - ((offset * 90))),((s0.y + 45) + ((s0.i * 45))),(73/*o_spike*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((450 - ((offset * 90))))) && (s1.y == ((45 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
s0.a = $F.instance_create.call(s0,(((((((s0.x + 180) + 270) + spaceout)) - ((offset * 90)))) + 22),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,(((((s0.x + 180) + 270) + spaceout)) - ((offset * 90))),((s0.y + 45) + ((s0.i * 45))),(73/*o_spike*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((((450 + spaceout)) - ((offset * 90))))) && (s1.y == ((45 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
}
if ($t(((carttype > 0)))) {
var color1 = $f.choose.call(s0,255,65535,$f.make_colour_rgb.call(s0,201,48,175));
var color2 = $f.choose.call(s0,$f.make_colour_rgb.call(s0,0,131,181),$f.make_colour_rgb.call(s0,109,81,209),$f.make_colour_rgb.call(s0,211,65,116));
var xx = $f.choose.call(s0,0,45,90);
var xx2 = $f.choose.call(s0,0,45);
var yy = $f.choose.call(s0,0,45);
s0.a = $F.instance_create.call(s0,(((((((s0.x + 180) + 225)) - ((offset * 45)))) + xx) + 22),(((s0.y + 45) + yy) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.tp = $F.instance_create.call(s0,((((((s0.x + 180) + 225)) - ((offset * 45)))) + xx),((s0.y + 45) + yy),(75/*o_teleport*/));
s0.tp.image_blend = color1;
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((((405 - ((offset * 45)))) + xx))) && (s1.y == ((45 + yy))))))) { $f.instance_destroy.call(s1); }
}
s0.a = $F.instance_create.call(s0,(((((((s0.x + 180) + 270)) - ((offset * 45))) - xx)) + 22),(((($B.room_height - 90) - yy)) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.tp = $F.instance_create.call(s0,(((((s0.x + 180) + 270)) - ((offset * 45))) - xx),(($B.room_height - 90) - yy),(75/*o_teleport*/));
s0.tp.image_blend = color1;
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == (((450 - ((offset * 45))) - xx))) && (s1.y == ((($B.room_height - 90) - yy))))))) { $f.instance_destroy.call(s1); }
}
if ($t((((carttype == 2) && ($G.level == 11))))) {
s0.a = $F.instance_create.call(s0,(((((((s0.x + 180) + 180) + ((offset * 45)))) - xx2)) + 22),(((((s0.y + 90)) - yy)) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.tp = $F.instance_create.call(s0,(((((s0.x + 180) + 180) + ((offset * 45)))) - xx2),(((s0.y + 90)) - yy),(75/*o_teleport*/));
s0.tp.image_blend = color2;
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((((360 + ((offset * 45)))) - xx2))) && (s1.y == ((90 - yy))))))) { $f.instance_destroy.call(s1); }
}
s0.a = $F.instance_create.call(s0,(((((s0.x + 180) + 225) + ((offset * 45))) + xx) + 22),(((($B.room_height - 135)) + yy) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.tp = $F.instance_create.call(s0,((((s0.x + 180) + 225) + ((offset * 45))) + xx),((($B.room_height - 135)) + yy),(75/*o_teleport*/));
s0.tp.image_blend = color2;
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == (((405 + ((offset * 45))) + xx))) && (s1.y == (((($B.room_height - 135)) + yy))))))) { $f.instance_destroy.call(s1); }
}
}
}
}
if ($t((($G.bossLevel == "o_middle_horn")))) {
for (s0.j = 0; (s0.j < 4); s0.j += 1) {
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
s0.lader = $F.instance_create.call(s0,((s0.x + 315) + ((s0.j * 45))),((s0.y + 45) + ((s0.i * 45))),(74/*o_ladder*/));
if ($t(((s0.j == 0)))) { s0.lader.image_index = 0; } else { if ($t(((s0.j == 3)))) { s0.lader.image_index = 2; } else { s0.lader.image_index = 1; } }
}
}
}
var lostSoulX = $f.choose.call(s0,1,2,3);
if ($t((($G.level == 11)))) { lostSoulX = $f.choose.call(s0,4,5,6); }
if ($t((($t((($t(((($G.level == 3) && ($f.irandom.call(s0,5) < ((1 + $G.hardmode)))))) || $t(((($G.level == 11) && ($f.irandom.call(s0,3) < ((1 + $G.hardmode))))))))) && ($G.challengeType == 0))))) {
var chance = $f.choose.call(s0,0,1,2);
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t(((($t((((chance == 0) || (chance == 2)))) && (s1.x == ((180 + ((lostSoulX * 45)))))) && (s1.y == 90))))) {
$F.place_baby.call(s1,22,40,32,false,false);
s1.a = $F.instance_create.call(s1,(s1.x + 22),(s1.y + 33),(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s1,(18/*s_baby_avel_ghost*/),0.8,1);
$f.instance_destroy.call(s1);
}
if ($t(((($t((((chance == 1) || (chance == 2)))) && (s1.x == ((180 + ((lostSoulX * 45)))))) && (s1.y == (($B.room_height - 135))))))) {
$F.place_baby.call(s1,22,40,32,false,false);
s1.a = $F.instance_create.call(s1,(s1.x + 22),(s1.y + 33),(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s1,(18/*s_baby_avel_ghost*/),0.8,1);
$f.instance_destroy.call(s1);
}
}
}
}
if ($t((($G.challengeType == 2)))) {
for (s0.j = 0; (s0.j < 5); s0.j += 1) {
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + 22) + ((s0.j * 90))),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((s0.x + 180) + ((s0.j * 90))),((s0.y + 45) + ((s0.i * 45))),(72/*o_rail*/));
}
var babyType = (24/*o_baby_BBobby*/);
if ($t(((s0.j == 1)))) { babyType = (52/*o_baby_Pegasus*/); }
if ($t(((s0.j == 2)))) { babyType = (31/*o_baby_FreezerBaby*/); }
if ($t(((s0.j == 3)))) { babyType = (51/*o_baby_PaschalCandle*/); }
if ($t(((s0.j == 4)))) { babyType = (26/*o_baby_CubeofMeat*/); }
s0.sp = $F.instance_create.call(s0,(((s0.x + 180) + 22) + ((s0.j * 90))),(((s0.y + 45) + $f.choose.call(s0,45,90,135,180)) + 40),babyType);
s0.sp.minecart = true;
s0.sp.topRail = ((s0.y + 35) + 40);
s0.sp.bottomRail = ((($B.room_height - 80)) + 40);
}
}
if ($t((($G.challengeType == 5)))) {
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
for (s0.k = 0; (s0.k < 10); s0.k += 1) {
if ($t((((s0.i != 2) && (s0.i != 3))))) {
s0.a = $F.instance_create.call(s0,(((s0.x + 180) + ((s0.k * 45))) + 22),(((s0.y + 45) + ((s0.i * 45))) + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.instance_create.call(s0,((s0.x + 180) + ((s0.k * 45))),((s0.y + 45) + ((s0.i * 45))),(73/*o_spike*/));
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((((s1.x == ((180 + ((s0.k * 45))))) && (s1.y == ((45 + ((s0.i * 45))))))))) { $f.instance_destroy.call(s1); }
}
}
}
}
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) { $F.instance_create.call(s1,(s1.x - 22),(s1.y - 33),(6/*o_spot_grid*/)); }
}
};
// gml_GlobalScript_whatbabyshoulddo.gml
$F.whatbabyshoulddo = function(){ const s0 = this;
{
if ($t(((s0.hittimer > 0)))) { s0.hittimer -= $F.gn.call(s0,0.2); } else { s0.hittimer = 0; }
if ($t(((s0.hittimerfrozen > 0)))) { s0.hittimerfrozen -= $F.gn.call(s0,0.2); } else { s0.hittimerfrozen = 0; }
if ($t(((s0.boop > 0)))) { s0.boop -= $F.gn.call(s0,0.2); } else { s0.boop = 0; }
if ($t(((s0.pilled > 0)))) { s0.pilled -= $F.gn.call(s0,1); } else { s0.pilled = 0; }
if ($t(((s0.shadowGlow > 0)))) { s0.shadowGlow -= $F.gn.call(s0,0.2); } else { s0.shadowGlow = 0; }
if ($t((((s0.x < 180) || (s0.x > $oi(15).levelBorder))))) {
s0.hp = 0;
s0.hittimer = 2;
}
if ($t((($t(s0.floaty) && (s0.frozen == 0))))) {
if ($t((((s0.ftimer == 0) && (s0.f < 2))))) { s0.f += ((0.05 * s0.baby_speed)); } else { s0.ftimer = 1; }
if ($t((((s0.ftimer == 1) && (s0.f > (-(2))))))) { s0.f -= ((0.05 * s0.baby_speed)); } else { s0.ftimer = 0; }
}
if ($t((((s0.ftimer2 == 0) && (s0.f2 < 2))))) { s0.f2 += 0.025; } else { s0.ftimer2 = 1; }
if ($t((((s0.ftimer2 == 1) && (s0.f2 > (-(2))))))) { s0.f2 -= 0.025; } else { s0.ftimer2 = 0; }
s0.depth = ($B.room_height - s0.y);
if ($t((((s0.launching >= 80) && (s0.hp > 0))))) {
s0.hp = 0;
$F.s_play.call(s0,(33/*s_charger_charge2*/),0.8,1);
}
if ($t(((s0.hp <= 0)))) {
if ($t((((s0.type == 5) && $t(s0.invincible))))) { $F.instance_explode.call(s0,false,true,true,true,(30/*s_boom*/)); }
if ($t(((s0.type == 11)))) { $F.instance_explode.call(s0,false,true,true,false,(11/*s_bbf_explosion*/)); }
if ($t(((s0.type == 12)))) {
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1.05);
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (188/*s_farding*/);
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.image_speed = $F.gn.call(s0,0.33);
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((($f.distance_to_object.call(s1,s0) < 45)))) {
if ($t((((((((s1.pushed == 0) && (s1.teleporting <= 0)) && (s1.draggedAway <= 0)) && (!($t(s1.boss)))) && $t(s1.canbepushed)) && (s1.object_index != (89/*o_gurgle*/)))))) {
s1.pushed = $f.random_range.call(s1,1,1.5);
if ($t(((s1.charmed == (-(1)))))) { s1.pusheddir = 0; } else { s1.pusheddir = 180; }
}
if ($t((((s1.charmed == (-(1))) && (!($t(s1.immunedToGases))))))) { $F.set_poison.call(s1,10); }
}
}
}
if ($t(((s0.type == 26)))) { $F.instance_explode.call(s0,false,true,true,false,(11/*s_bbf_explosion*/)); }
if ($t(((s0.type == 32)))) { $F.instance_create.call(s0,s0.x,s0.y,(106/*lostSoul_died*/)); }
if ($t(((s0.type == 34)))) {
s0.chub = $F.instance_create.call(s0,s0.x,(s0.y - 16),(110/*o_chubber*/));
s0.chub.image_xscale = s0.image_xscale;
}
if ($t(($F.check_item.call(s0,0,14)))) {
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1.05);
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (189/*s_pushing_fard*/);
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.image_speed = $F.gn.call(s0,0.33);
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((((((($f.distance_to_object.call(s1,s0) < 45) && (s1.pushed == 0)) && (s1.teleporting <= 0)) && (s1.draggedAway <= 0)) && (!($t(s1.boss)))) && $t(s1.canbepushed)) && (s1.object_index != (89/*o_gurgle*/)))))) {
s1.pushed = $f.random_range.call(s1,0.75,1.1);
if ($t(((s1.charmed == (-(1)))))) { s1.pusheddir = 0; } else { s1.pusheddir = 180; }
}
}
}
$F.s_play.call(s0,$f.choose.call(s0,(5/*s_baby_death_1*/),(6/*s_baby_death_2*/),(7/*s_baby_death_3*/)),0.8,1);
$f.instance_destroy.call(s0);
}
if ($t((s0.shoveled))) {
s0.image_speed = 0;
if ($t((((((((s0.type != 4) && (s0.type != 21)) && (s0.type != 23)) && (s0.type != 29)) && (s0.type != 35)) && (s0.type != 42))))) {
s0.sprite_index = (66/*s_baby_alt*/);
if ($t(((s0.shoveled_offset > 0)))) { s0.image_index = (((s0.type * 3)) - 5); } else { s0.image_index = (((s0.type * 3)) - 4); }
if ($t((($t((((s0.type == 27) || (s0.type == 28)))) && (s0.strong == 2))))) {
s0.sprite_index = (68/*s_baby_alt_blue*/);
if ($t(((s0.shoveled_offset > 0)))) { s0.image_index = ((((s0.type * 3)) - 5) - 75); } else { s0.image_index = ((((s0.type * 3)) - 4) - 75); }
}
}
if ($t(((s0.shoveled_offset < (-(11)))))) { $f.instance_destroy.call(s0); }
if ($t(((s0.shoveled_offset > (-(12)))))) { s0.shoveled_offset -= 0.5; }
if ($t(((s0.shoveled_offset == 0.5)))) {
if ($t(((s0.type == 4)))) {
s0.image_xscale = 1.33;
s0.image_yscale = 0.75;
}
$F.s_play.call(s0,(29/*s_shoveled*/),0.9,1.1);
s0.boop = 3;
s0.hittimer = 1.4;
}
s0.f = 0;
s0.ftimer = (-(1));
s0.pilled = 0;
}
s0.stable = (((!($t(s0.shoveled))) && (!($t($oi(15).level_finished)))) && (s0.pilled == 0));
if ($t(((s0.pilled != 0)))) { s0.image_speed = 0; }
if ($t(($oi(15).level_finished))) { s0.timer = 0; }
s0.strongsmooth += ((((s0.strong - s0.strongsmooth)) * $F.gn.call(s0,0.1)));
var nearestHG = $f.instance_nearest.call(s0,s0.x,s0.y,(32/*o_baby_HallowedGround*/));
if ($t((((nearestHG != (-(4))) && ($f.distance_to_object.call(s0,nearestHG) < ((45 * nearestHG.strong))))))) {
s0.boostedbyhallowedground = 1;
if ($t((nearestHG.smart))) { s0.smartFromHGround = 1; }
} else {
s0.boostedbyhallowedground = 0;
s0.smartFromHGround = 0;
}
s0.smart = ($t(s0.smartFromHGround) || $t(s0.smartByBook));
s0.image_xscale_smooth += ((((s0.image_xscale - s0.image_xscale_smooth)) * $F.gn.call(s0,0.33)));
if ($t((($t(s0.minecart) && ($G.mouse_type == 0))))) {
$F.scr_minecart_control.call(s0,(-(22)));
} else { if ($t(((($G.bossLevel == "") || $t(((($G.bossLevel != "") && (s0.x < $oi(15).levelBorder)))))))) {
s0.x += ((((s0.actualX - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += ((((s0.actualY - s0.y)) * $F.gn.call(s0,0.1)));
} }
if ($t((($t(s0.stable) && $t((((s0.shoottype == 25) || $t((((s0.type == 13) && (s0.shoottypeBack == 25))))))))))) {
if ($t(((s0.ghostTimer < 70)))) {
if ($t((s0.ghostDanger))) { s0.ghostTimer += $F.gn.call(s0,1); }
if ($t(((s0.ghostIndex > 7)))) { s0.ghostIndex = 0; }
s0.ghostIndex += $F.gn.call(s0,s0.baby_speed);
s0.ghostAttacked = false;
} else {
s0.ghostTimer += $F.gn.call(s0,1);
s0.ghostIndex += $F.gn.call(s0,0.15);
if ($t(((s0.ghostIndex < 8)))) { s0.ghostIndex = 8; }
if ($t((((s0.ghostTimer >= 75) && (!($t(s0.ghostAttacked))))))) {
$F.s_play.call(s0,$f.choose.call(s0,(83/*s_tear_shoot_1*/),(84/*s_tear_shoot_2*/)),0.9,1.1);
s0.st = $F.shoot_tear.call(s0,(90 + ((90 * s0.image_xscale))),(-(1)),4,20,6,(-(20)));
s0.st.x = ((810 - s0.x) - ((6 * s0.image_xscale)));
s0.st.y = ((395 - s0.y) - 20);
s0.st.inScale = $f.sign.call(s0,(-(s0.image_xscale)));
s0.ghostAttacked = true;
}
if ($t(((s0.ghostIndex >= 13.5)))) { s0.ghostTimer = (0 + $f.ceil.call(s0,$F.boost.call(s0,21))); }
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) {
if ($t(((s0.ghostIndex > 7)))) { s0.ghostIndex = 0; }
s0.ghostIndex += $F.gn.call(s0,s0.baby_speed);
}
}
};