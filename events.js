$EV("achievement","Create","0",function(){ const s0 = this;
{
s0.timer = 0;
s0.timer2 = 0;
s0.arcY = (1 - $f.clamp.call(s0,(s0.timer / 180),0,1));
s0.interY = $F.interpolate.call(s0,s0.arcY);
s0.interY2 = $F.interpolate.call(s0,(1 - $f.clamp.call(s0,(s0.timer / 176),0,1)));
s0.spin = 0;
s0.spin2 = 0;
s0.xx = (-(800));
s0.back = 0;
s0.type = 1;
s0.depth = (-(1000002));
}
});
$EV("achievement","Draw","0",function(){ const s0 = this;
{
s0.spin2 += 0.33;
if ($t(((s0.timer > 2)))) {
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,(0.55 * s0.interY2));
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,(((s0.xx - ((s0.timer2 / 20)))) + ((s0.timer2 / 10))),s0.y,2,2,(((s0.spin2 + s0.spin)) - 525),s0.image_blend,(s0.interY * 0.66));
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,(((s0.xx - ((s0.timer2 / 20)))) + ((s0.timer2 / 10))),s0.y,2,2,((((-(s0.spin2)) + s0.spin)) - 525),s0.image_blend,(s0.interY * 0.33));
$f.draw_sprite_ext.call(s0,(18/*ui_achievement_back*/),s0.back,(((s0.xx - ((s0.timer2 / 20)))) + ((s0.timer2 / 10))),s0.y,(0.66 + ((0.44 * s0.interY))),(0.66 + ((0.44 * s0.interY))),(s0.spin - 131),s0.image_blend,s0.image_alpha);
var image = (17/*ui_achievement*/);
$f.draw_sprite_ext.call(s0,image,s0.type,(((s0.xx - ((s0.timer2 / 20)))) + ((s0.timer2 / 10))),s0.y,(0.66 + ((0.44 * s0.interY))),(0.66 + ((0.44 * s0.interY))),(s0.spin - 131),s0.image_blend,(0.5 + ((0.5 * s0.interY))));
}
}
});
$EV("achievement","Step","0",function(){ const s0 = this;
{
if ($t(((s0.timer == 20)))) { $F.s_play.call(s0,(202/*s_bookpageturn*/),0.9,1); }
if ($t(((s0.timer >= 175)))) {
$oi(15).checkingAchievement = false;
$f.instance_destroy.call(s0);
}
if ($t(((s0.timer == 101)))) { $F.s_play.call(s0,(196/*s_scroll_down*/),1,1); }
s0.arcY = (1 - $f.clamp.call(s0,(s0.timer / 200),0,1));
s0.interY = $F.interpolate.call(s0,s0.arcY);
s0.interY2 = $F.interpolate.call(s0,(1 - $f.clamp.call(s0,(s0.timer / 176),0,1)));
s0.spin += ((((1 - s0.interY)) * 4));
if ($t(((s0.timer < 100)))) {
s0.xx = ((($B.room_width / 2)) - ((((1 - s0.interY)) * 800)));
(s0.timer++);
} else { if ($t(((s0.timer2 < 30)))) {
(s0.timer2++);
} else {
s0.xx = ((($B.room_width / 2)) + ((((1 - s0.interY)) * 800)));
(s0.timer++);
} }
}
});
$EV("blood","Create","0",function(){ const s0 = this;
{
s0.timer = 0;
s0.image_speed = 0;
s0.image_index = $f.irandom.call(s0,5);
s0.image_xscale = 0.5;
s0.image_yscale = 0.5;
}
});
$EV("blood","Draw","0",function(){ const s0 = this;
{
return;
}
});
$EV("blood","Step","0",function(){ const s0 = this;
{
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 500)))) {
s0.image_xscale += ((((1 - s0.image_xscale)) * $F.gn.call(s0,0.1)));
s0.image_yscale += ((((1 - s0.image_yscale)) * $F.gn.call(s0,0.1)));
}
if ($t(((s0.timer > 500)))) {
if ($t(((s0.image_xscale > 0)))) {
s0.image_xscale -= 0.0066;
s0.image_yscale -= 0.0066;
s0.image_alpha -= 0.0125;
}
if ($t(((s0.image_alpha <= 0)))) { $f.instance_destroy.call(s0); }
}
}
});
$EV("explosion","Create","0",function(){ const s0 = this;
{
s0.image_speed = $F.gn.call(s0,0.425);
s0.explodedenemy = false;
s0.sound = 0;
s0.boop = 1.5;
s0.setdepth = 0;
}
});
$EV("explosion","Draw","0",function(){ const s0 = this;
{
if ($t((s0.explodedenemy))) { $f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.y,(0.66 * s0.image_yscale),(0.66 * s0.image_yscale),0,s0.image_blend,(((1 - ((s0.image_index / ((s0.image_number - 1)))))) * 0.33)); }
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.image_alpha);
if ($t((s0.explodedenemy))) {
s0.boop += ((((0 - s0.boop)) * 0.1));
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,200,200),0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.boop);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
}
});
$EV("explosion","Other","7",function(){ const s0 = this;
{
$F.action_kill_object.call(s0);
}
});
$EV("explosion","Step","0",function(){ const s0 = this;
{
if ($t(((s0.setdepth == 0)))) { s0.depth = (($B.room_height - s0.y) - 45); } else { s0.depth = s0.setdepth; }
if ($t(((((s0.sound == 0) && (s0.sprite_index == (270/*hardhead_skull*/))) && (s0.image_index >= 5))))) {
$F.s_play.call(s0,(128/*s_hardhead_skull*/),0.75,0.9);
s0.sound = 1;
}
if ($t(((((s0.sound == 0) && (s0.sprite_index == (245/*o_mrShy_maskDrop*/))) && (s0.image_index >= 5))))) {
$F.s_play.call(s0,(73/*s_metal_hit1*/),0.75,0.9);
s0.speed = 0;
s0.sound = 1;
}
if ($t(((s0.sprite_index == (340/*whale_death*/))))) {
if ($t((((s0.sound == 0) && (s0.image_index >= 1))))) {
$F.s_play.call(s0,(154/*s_ragdoll_throw1*/),0.9,1);
s0.sound = 1;
}
if ($t((((s0.sound == 1) && (s0.image_index >= 14))))) {
$F.s_play.call(s0,(234/*s_whale_pop*/),0.8,1);
s0.sound = 2;
}
}
}
});
$EV("flame_spawner","Create","0",function(){ const s0 = this;
{
s0.timer = 0;
s0.mode = 0;
s0.damage = 40;
s0.smart = 0;
}
});
$EV("flame_spawner","Step","0",function(){ const s0 = this;
{
if ($t((((s0.mode == 0) || (s0.mode == 3))))) {
for (s0.i = 0; (s0.i < 10); (s0.i++)) {
if ($t(((s0.timer == ((3 * s0.i)))))) {
if ($t((((((s0.x + 22) + ((45 * s0.i)))) < $B.room_width)))) {
s0.a = $F.instance_create.call(s0,((s0.x + 22) + ((45 * s0.i))),s0.y,(105/*explosion*/));
s0.a.sprite_index = (197/*s_flameburst*/);
s0.a.image_speed = 0.425;
if ($t(((s0.mode == 3)))) { s0.a.sprite_index = (198/*s_flameburst_blue*/); }
s0.a.image_xscale = 1.33;
}
if ($t((((((s0.x - 22) - ((45 * s0.i)))) > 170)))) {
s0.a = $F.instance_create.call(s0,((s0.x - 22) - ((45 * s0.i))),s0.y,(105/*explosion*/));
s0.a.sprite_index = (197/*s_flameburst*/);
s0.a.image_speed = 0.425;
if ($t(((s0.mode == 3)))) { s0.a.sprite_index = (198/*s_flameburst_blue*/); }
s0.a.image_xscale = 1.33;
}
}
}
}
if ($t(((s0.mode == 1)))) {
for (s0.i = 0; (s0.i < 6); (s0.i++)) {
if ($t(((s0.timer == ((3 * s0.i)))))) {
if ($t((((((s0.y + 22) + ((45 * s0.i)))) < (($B.room_height - 40)))))) {
s0.a = $F.instance_create.call(s0,s0.x,((s0.y + 22) + ((45 * s0.i))),(105/*explosion*/));
s0.a.sprite_index = (198/*s_flameburst_blue*/);
s0.a.image_speed = $F.gn.call(s0,0.425);
s0.a.image_xscale = 1.33;
}
if ($t((((((s0.y - 22) - ((45 * s0.i)))) > 40)))) {
s0.a = $F.instance_create.call(s0,s0.x,((s0.y - 22) - ((45 * s0.i))),(105/*explosion*/));
s0.a.sprite_index = (198/*s_flameburst_blue*/);
s0.a.image_speed = $F.gn.call(s0,0.425);
s0.a.image_xscale = 1.33;
}
}
}
}
if ($t((((s0.timer == 1) && $t(((((s0.mode == 0) || (s0.mode == 1)) || (s0.mode == 3)))))))) {
if ($t(((s0.mode == 3)))) { $F.s_play.call(s0,(78/*s_salvation_sound*/),1,1); } else { $F.s_play.call(s0,(54/*s_flame*/),1,1); }
$G.shake = 6;
$oi(15).winalpha = 1;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((($t((($t(((((s1.y < ((s0.y + 8))) && (s1.y > ((s0.y - 16)))) && $t((((s0.mode == 0) || (s0.mode == 3))))))) || $t(((((s1.x < ((s0.x + 25))) && (s1.x > ((s0.x - 25)))) && (s0.mode == 1))))))) && (s1.charmed == (-(1))))))) {
s1.frozen = 0;
if ($t(((s1.object_index == (91/*o_mulliboom*/))))) { s1.defused = false; }
if ($t(((s1.object_index == (3/*o_william*/))))) {
if ($t(((s1.sprite_index == (339/*o_william_defused*/))))) { s1.sprite_index = (291/*o_william_idle*/); }
if ($t((((s0.mode == 1) && (s1.sprite_index != (178/*o_william_blue*/)))))) { s1.sprite_index = (178/*o_william_blue*/); }
}
if ($t(((s0.mode < 3)))) {
if ($t(((!($t(s1.immunedToFire)))))) {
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
} }
} else {
s1.killedbyexplosion = true;
s1.hp -= 2000;
}
}
} else { if ($t((s1.boss))) {
s1.hittimer = 1;
s1.hp -= ((s1.maxhp / 10));
} else {
s1.killedbyexplosion = true;
s1.hp -= 2000;
} }
}
}
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t((($t(((((s1.y < ((s0.y + 8))) && (s1.y > ((s0.y - 8)))) && $t((((s0.mode == 0) || (s0.mode == 3))))))) || $t(((((s1.x < ((s0.x + 25))) && (s1.x > ((s0.x - 25)))) && (s0.mode == 1)))))))) {
if ($t(((((s1.type == 27) || (s1.type == 28)) || (s1.type == 29))))) {
if ($t(((s0.mode == 0)))) {
if ($t((s1.extinguished))) {
s1.boop = 2;
s1.extinguished = false;
s1.frozen = 0;
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
}
}
if ($t((((s0.mode == 1) || (s0.mode == 3))))) {
if ($t((((s1.strong == 1) || $t(s1.extinguished))))) {
s1.boop = 2;
s1.strong = 2;
s1.extinguished = false;
s1.frozen = 0;
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
}
}
}
}
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) {
if ($t((($t(((((s1.y < ((s0.y + 8))) && (s1.y > ((s0.y - 8)))) && $t((((s0.mode == 0) || (s0.mode == 3))))))) || $t(((((s1.x < ((s0.x + 25))) && (s1.x > ((s0.x - 25)))) && (s0.mode == 1)))))))) { s1.hp -= 2000; }
}
}
(s0.timer++);
if ($t(((s0.mode == 2)))) {
var sprite = (197/*s_flameburst*/);
if ($t(((s0.damage > 40)))) { sprite = (198/*s_flameburst_blue*/); }
var xx = (s0.x + (((((s0.timer - 3)) * 9) * s0.image_xscale)));
if ($t(((((s0.timer == 3) || (s0.timer == 8)) || $t((($t(s0.smart) && (s0.timer == 13)))))))) {
for (s0.i = 0; (s0.i < 3); (s0.i++)) {
if ($t(((((((((((s0.y + 22)) - 45)) + ((45 * s0.i)))) < (($B.room_height - 40))) && (((((((s0.y + 22)) - 45)) + ((45 * s0.i)))) > 45)) && (xx < $B.room_width))))) {
s0.a = $F.instance_create.call(s0,xx,(((((s0.y + 22)) - 45)) + ((45 * s0.i))),(105/*explosion*/));
s0.a.sprite_index = sprite;
s0.a.image_speed = $F.gn.call(s0,0.425);
s0.a.image_xscale = 1.33;
}
}
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
xx = (s0.x + (((((s0.timer - 3)) * 9) * s0.image_xscale)));
if ($t(((($t((((((s1.x < ((xx + 30))) && (s1.x > ((xx - 30)))) && (s1.y < ((s0.y + 66)))) && (s1.y > ((s0.y - 66)))))) && (xx < $B.room_width)) && (s1.charmed == (-(1))))))) {
s1.frozen = 0;
if ($t(((s1.object_index == (91/*o_mulliboom*/))))) { s1.defused = false; }
if ($t(((s1.object_index == (3/*o_william*/))))) {
if ($t(((s1.sprite_index == (339/*o_william_defused*/))))) { s1.sprite_index = (291/*o_william_idle*/); }
if ($t((((sprite == (198/*s_flameburst_blue*/)) && (s1.sprite_index != (178/*o_william_blue*/)))))) { s1.sprite_index = (178/*o_william_blue*/); }
}
if ($t(((!($t(s1.immunedToFire)))))) {
if ($t(((s1.hp > s0.damage)))) {
$F.hit_enemy.call(s1,s0.damage,$f.choose.call(s1,(100/*s_deserter_fire1*/),(101/*s_deserter_fire2*/)),"hitAnyways");
} else {
s1.killedbyexplosion = true;
s1.hp = 0;
}
}
}
}
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t((($t((((((s1.x < ((xx + 30))) && (s1.x > ((xx - 30)))) && (s1.y < ((s0.y + 66)))) && (s1.y > ((s0.y - 66)))))) && (xx < $B.room_width))))) {
if ($t(((((s1.type == 27) || (s1.type == 28)) || (s1.type == 29))))) {
if ($t(((sprite == (197/*s_flameburst*/))))) {
if ($t((s1.extinguished))) {
s1.boop = 2;
s1.extinguished = false;
s1.frozen = 0;
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
}
}
if ($t(((sprite == (198/*s_flameburst_blue*/))))) {
if ($t((((s1.strong == 1) || $t(s1.extinguished))))) {
s1.boop = 2;
s1.strong = 2;
s1.extinguished = false;
s1.frozen = 0;
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
}
}
}
}
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) {
xx = (s0.x + (((((s0.timer - 3)) * 9) * s0.image_xscale)));
if ($t((($t((((((s1.x < ((xx + 30))) && (s1.x > ((xx - 30)))) && (s1.y < ((s0.y + 66)))) && (s1.y > ((s0.y - 66)))))) && (xx < $B.room_width))))) {
var dmg = s0.damage;
if ($t((((s1.object_index == (70/*o_iceberg*/)) && (s1.sprite_index != (307/*s_safe*/)))))) { dmg = (s0.damage * 2); }
$F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/));
}
}
}
}
}
});
$EV("lostSoul_died","Create","0",function(){ const s0 = this;
{
s0.vspeed = (-(4));
s0.timer = 0;
}
});
$EV("lostSoul_died","Draw","0",function(){ const s0 = this;
{
var headshake = 0;
if ($t(((((s0.timer % 4)) == 0)))) { headshake = (0.5 + ((s0.vspeed * 0.2))); } else { headshake = (-(((0.5 + ((s0.vspeed * 0.2)))))); }
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,(s0.x + headshake),s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.image_alpha);
}
});
$EV("lostSoul_died","Step","0",function(){ const s0 = this;
{
s0.vspeed += ((((0 - s0.vspeed)) * $F.gn.call(s0,0.05)));
s0.image_alpha += ((((0 - s0.image_alpha)) * $F.gn.call(s0,0.05)));
s0.depth = (($B.room_height - s0.y) - 45);
if ($t(((s0.image_alpha <= 0.01)))) { $f.instance_destroy.call(s0); }
s0.timer += 1;
}
});
$EV("o_arc_shot","Alarm","0",function(){ const s0 = this;
{
s0.spd = (s0.checkdist * 0.015);
s0.xtarget = (s0.x + $f.lengthdir_x.call(s0,s0.checkdist,s0.checkdir));
s0.ytarget = (s0.y + $f.lengthdir_y.call(s0,s0.checkdist,s0.checkdir));
s0.x += s0.shiftX;
s0.drawn = true;
s0.xx = s0.x;
s0.yy = s0.y;
}
});
$EV("o_arc_shot","Create","0",function(){ const s0 = this;
{
s0.furthestbaby = (-(4));
s0.targettype = (23/*o_baby*/);
s0.checkdist = (-(1));
s0.checkdir = 180;
s0.spd = (s0.checkdist * 0.015);
s0.xtarget = (-(1));
s0.ytarget = (-(1));
s0.image_speed = 0.33;
(s0.alarm ??= [])[0] = 1;
s0.damage = 40;
s0.shiftX = (-(6));
s0.drawn = false;
s0.bounces = 0;
s0.justbouncedfrom = (-(1));
s0.height = 150;
s0.xx = s0.x;
s0.yy = s0.y;
}
});
$EV("o_arc_shot","Draw","0",function(){ const s0 = this;
{
var ch = s0.checkdist;
if ($t(((s0.checkdist == 0)))) { ch = 0.000001; }
var arcY = (1 - $f.clamp.call(s0,($f.point_distance.call(s0,s0.x,s0.y,s0.xtarget,s0.ytarget) / ch),0,1));
var interY = $F.interpolate.call(s0,arcY);
if ($t((s0.drawn))) {
var scale = (0.77 + ((0.22 * interY)));
if ($t((((s0.sprite_index == (155/*s_sorbet_projectile*/)) || (s0.sprite_index == (156/*s_safe_projectile*/)))))) { scale = (1 + ((0.2 * interY))); }
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.y,(0.66 - ((interY * 0.44))),(0.66 - ((interY * 0.44))),0,(16777215),0.33);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,(s0.y - ((interY * s0.height))),scale,scale,s0.image_angle,s0.image_blend,s0.image_alpha);
}
}
});
$EV("o_arc_shot","Step","0",function(){ const s0 = this;
{
s0.image_speed = $F.gn.call(s0,0.33);
s0.depth = (($B.room_height - s0.y) - 45);
if ($t((($t((((s0.shiftX > 0) && (s0.x > (($B.room_width - 60)))))) || $t((((s0.shiftX <= 0) && (s0.x < 240)))))))) { s0.bounces = 0; }
if ($t((s0.drawn))) {
if ($t(((($t($f.instance_exists.call(s0,s0.furthestbaby)) && $t((((s0.targettype == (81/*o_enemy*/)) || $t((((s0.targettype != (81/*o_enemy*/)) && $t((((!($t(s0.furthestbaby.minecart))) || $t((($t(s0.furthestbaby.minecart) && (!($t(s0.furthestbaby.touchedByMouse)))))))))))))))) && ($f.point_distance.call(s0,s0.x,s0.y,s0.furthestbaby.x,s0.furthestbaby.y) < 40))))) {
if ($t(((s0.targettype == (17/*o_spot*/))))) {
s0.xtarget += ((((((s0.furthestbaby.x + 22)) - s0.xtarget)) * 0.2));
s0.ytarget += ((((((s0.furthestbaby.y + 33)) - s0.ytarget)) * 0.2));
} else {
s0.xtarget += ((((s0.furthestbaby.x - s0.xtarget)) * 0.2));
s0.ytarget += ((((s0.furthestbaby.y - s0.ytarget)) * 0.2));
}
}
if ($t((((s0.xtarget != (-(1))) && (s0.ytarget != (-(1))))))) { $f.move_towards_point.call(s0,s0.xtarget,s0.ytarget,$F.gn.call(s0,s0.spd)); }
}
if ($t((($t(((((s0.xtarget != (-(1))) && (s0.ytarget != (-(1)))) && ($f.point_distance.call(s0,s0.x,s0.y,s0.xtarget,s0.ytarget) < ((s0.spd * 3)))))) || ($f.point_distance.call(s0,s0.xx,s0.yy,s0.xtarget,s0.ytarget) < 30))))) {
if ($t((($t($f.instance_exists.call(s0,s0.furthestbaby)) && ($f.point_distance.call(s0,s0.x,s0.y,s0.furthestbaby.x,s0.furthestbaby.y) < 40))))) {
if ($t(((s0.targettype == (23/*o_baby*/))))) {
for (const s1 of $with(s0, (s0.furthestbaby))) { $F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/)); }
}
if ($t(((s0.targettype == (81/*o_enemy*/))))) {
for (const s1 of $with(s0, (s0.furthestbaby))) {
if ($t(((((s1.hp > 0) && $t(s1.canbeseen)) && (s1.x < $B.room_width))))) {
if ($t((s1.hardheaded))) {
$F.s_play.call(s1,(91/*s_arc_bouncehard*/),0.8,1);
s0.bounces += 1;
s1.shaked = 60;
} else {
if ($t((((s1.hp <= s0.damage) && $t((((s0.sprite_index == (153/*s_fiend_fireball*/)) || (s0.sprite_index == (154/*s_fiend_fireball_strong*/))))))))) { s1.spawnImpOnDeath = true; }
$F.hit_enemy.call(s1,s0.damage,(-(1)),"hitAnyways");
}
}
}
}
if ($t(((s0.targettype == (67/*o_tile*/))))) {
for (const s1 of $with(s0, (s0.furthestbaby))) {
if ($t(((s1.x < $B.room_width)))) { $F.hit_tile.call(s1,s0.damage,(-(1))); }
}
}
if ($t((((s0.targettype == (81/*o_enemy*/)) || (s0.targettype == (67/*o_tile*/)))))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((((((($f.point_distance.call(s1,s1.x,s1.y,s0.x,s0.y) < 30) && (s1.id != s0.furthestbaby)) && (s1.hp > 0)) && $t(s1.canbeseen)) && (s1.x < $B.room_width)) && (s1.charmed == (-(1))))))) {
s1.hittimer = 0.8;
s1.hp -= s0.damage;
}
}
}
}
if ($t(((s0.bounces > 0)))) {
if ($t((((s0.sprite_index == (149/*s_gello_ball*/)) || (s0.sprite_index == (150/*s_gello_ball_strong*/)))))) {
$F.s_play.call(s0,(92/*s_arc_bounce*/),1.4,1.6);
s0.b = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.b.sprite_index = (158/*s_gello_ripple_small*/);
s0.b.image_speed = 0.55;
s0.b.image_blend = s0.image_blend;
}
s0.justbouncedfrom = s0.furthestbaby;
var target = (-(4));
var checkside = 0;
if ($t(((s0.shiftX > 0)))) { checkside = ($B.room_width - 16); } else { checkside = 180; }
target = $F.check_for_enemy.call(s0,s0.x,s0.y,(s0.x + ((45 * $f.sign.call(s0,s0.shiftX)))),((s0.y - 5) - 45),checkside,((s0.y + 5) + 45),1,true,s0.justbouncedfrom);
if ($t(((target != (-(4)))))) {
s0.furthestbaby = target;
s0.checkdist = $f.point_distance.call(s0,s0.x,s0.y,target.x,target.y);
s0.checkdir = $f.point_direction.call(s0,s0.x,s0.y,target.x,target.y);
if ($t((($f.object_get_parent.call(s0,target.object_index) != (-(100)))))) { s0.targettype = $f.object_get_parent.call(s0,target.object_index); } else { s0.targettype = target.object_index; }
} else {
s0.furthestbaby = (-(4));
s0.checkdist = $f.point_distance.call(s0,s0.x,s0.y,checkside,s0.y);
s0.checkdir = $f.point_direction.call(s0,s0.x,s0.y,checkside,s0.y);
}
s0.xtarget = (s0.x + $f.lengthdir_x.call(s0,s0.checkdist,s0.checkdir));
s0.ytarget = (s0.y + $f.lengthdir_y.call(s0,s0.checkdist,s0.checkdir));
s0.spd = (s0.checkdist * 0.015);
if ($t(((s0.furthestbaby == (-(4)))))) { s0.bounces = 0; } else { s0.bounces -= 1; }
} else {
if ($t(((s0.sprite_index == (262/*gurgle_spit*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (186/*s_explosion*/);
s0.a.image_blend = $f.make_colour_rgb.call(s0,47,159,100);
s0.a.image_xscale = 1;
s0.a.image_yscale = 1;
s0.a.image_speed = $F.gn.call(s0,0.44);
$F.s_play.call(s0,(30/*s_boom*/),0.8,1);
}
if ($t((((s0.sprite_index == (147/*s_web_ball*/)) || (s0.sprite_index == (148/*s_web_ball_strong*/)))))) {
if ($t(((s0.x < $oi(15).levelBorder)))) {
s0.b = $F.instance_create.call(s0,(s0.x + $f.random_range.call(s0,(-(2)),2)),(s0.y + $f.random_range.call(s0,(-(2)),2)),(112/*web*/));
if ($t(((s0.sprite_index == (148/*s_web_ball_strong*/))))) {
s0.b.image_xscale = 1.5;
s0.b.image_yscale = 1.5;
}
s0.b.image_blend = s0.image_blend;
}
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (192/*s_web_explosion*/);
s0.a.image_xscale = 0.8;
s0.a.image_yscale = 1;
s0.a.image_speed = $F.gn.call(s0,0.66);
s0.a.image_blend = s0.image_blend;
$F.s_play.call(s0,(115/*s_fly_impact*/),0.8,1);
}
if ($t((((s0.sprite_index == (149/*s_gello_ball*/)) || (s0.sprite_index == (150/*s_gello_ball_strong*/)))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (157/*s_gello_ripple*/);
s0.a.image_speed = $F.gn.call(s0,0.55);
s0.a.image_blend = s0.image_blend;
$F.s_play.call(s0,(94/*s_tear_gello*/),0.8,1);
}
if ($t((((s0.sprite_index == (151/*s_blood_ball*/)) || (s0.sprite_index == (152/*s_blood_ball_strong*/)))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (193/*s_peeping_explosion*/);
s0.a.image_speed = $F.gn.call(s0,0.5);
s0.a.image_blend = s0.image_blend;
$F.s_play.call(s0,(94/*s_tear_gello*/),0.8,1);
}
if ($t(((s0.sprite_index == (155/*s_sorbet_projectile*/))))) {
$F.s_play.call(s0,(115/*s_fly_impact*/),0.8,1);
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.gap = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(82/*o_gaper*/));
s0.gap.maxhp = 160;
s0.gap.hp = 160;
s0.gap.hittimer = 2;
if ($t((($f.instance_number.call(s0,(23/*o_baby*/)) < 5)))) { s0.gap.speedmod = $f.random_range.call(s0,0.2,0.3); }
s0.a = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(105/*explosion*/));
s0.a.sprite_index = (192/*s_web_explosion*/);
s0.a.image_blend = $f.make_colour_rgb.call(s0,135,28,28);
s0.a.image_speed = $F.gn.call(s0,0.66);
s0.a.image_alpha = 0.8;
}
if ($t((((s0.sprite_index == (153/*s_fiend_fireball*/)) || (s0.sprite_index == (154/*s_fiend_fireball_strong*/)))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (199/*s_flameburst_purple*/);
s0.a.image_speed = $F.gn.call(s0,0.5);
s0.a.image_blend = s0.image_blend;
$F.s_play.call(s0,$f.choose.call(s0,(98/*s_tear_fiery_impact1*/),(99/*s_tear_fiery_impact2*/)),0.8,1);
}
if ($t(((s0.sprite_index == (156/*s_safe_projectile*/))))) {
$F.s_play.call(s0,(146/*s_megaplum_slam1*/),0.8,1);
$F.s_play.call(s0,(71/*s_safe_falling*/),0.9,1);
$G.shake = 6;
var nearSpot = $f.max.call(s0,$f.instance_place.call(s0,s0.x,s0.y,(23/*o_baby*/)),$f.instance_place.call(s0,s0.x,s0.y,(17/*o_spot*/)),$f.instance_place.call(s0,s0.x,s0.y,(71/*o_unusualFloor*/)));
if ($t(((nearSpot != (-(4)))))) {
for (const s1 of $with(s0, (nearSpot))) {
var fr = $F.instance_create.call(s1,s1.x,(s1.y - 7),(70/*o_iceberg*/));
for (const s2 of $with(s1, (fr))) {
s2.trappedbaby = (-(1));
s2.sprite_index = (307/*s_safe*/);
s2.image_xscale = 1;
}
if ($t(($F.instance_is.call(s1,s1,(23/*o_baby*/))))) {
fr.actualX = s1.actualX;
fr.actualY = (s1.actualY - 7);
if ($t((s1.minecart))) {
fr.minecart = true;
fr.bottomRail = (s1.bottomRail - 7);
fr.topRail = (s1.topRail - 7);
}
s1.dontLeaveSpot = true;
$f.instance_destroy.call(s1);
} else { if ($t(($F.instance_is.call(s1,s1,(17/*o_spot*/))))) {
fr.actualX = (s1.actualX + 22);
fr.actualY = (s1.actualY + 33);
if ($t((s1.minecart))) {
fr.minecart = true;
fr.bottomRail = (s1.bottomRail + 33);
fr.topRail = (s1.topRail + 33);
}
$f.instance_destroy.call(s1);
} else { if ($t(($F.instance_is.call(s1,s1,(71/*o_unusualFloor*/))))) {
fr.dontLeaveSpot = true;
fr.actualX = (s1.x + 22);
fr.actualY = (s1.y + 33);
$F.scr_stop_minecarts.call(s1);
} else {
for (const s2 of $with(s1, ($F.instance_create.call(s1,s1.x,s1.y,(105/*explosion*/))))) { s2.sprite_index = (186/*s_explosion*/); }
fr = (-(4));
$F.s_play.call(s1,(11/*s_bbf_explosion*/));
$f.instance_destroy.call(s1,fr,false);
} } }
if ($t((fr))) {
fr.x = fr.actualX;
fr.y = fr.actualY;
}
}
}
}
$f.instance_destroy.call(s0);
}
}
}
});
$EV("o_baby_Abel","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Abel","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Abel","Create_0");
s0.type = 25;
s0.shoottype = s0.type;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
}
});
$EV("o_baby_Abel","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Abel","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Abel","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,3,7);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_AcidBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_AcidBaby","Create_0");
s0.type = 24;
s0.timer = 0;
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09);
s0.farding = 0;
s0.pillType = (-(1));
s0.replicable = false;
}
});
$EV("o_baby_AcidBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_AcidBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_AcidBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
if ($t((((s0.farding == 0) && (s0.image_index >= 4.5))))) { s0.image_index = 0; }
}
if ($t(((s0.farding >= 1)))) {
s0.image_speed = $F.gn.call(s0,(s0.baby_speed * 2));
if ($t(((s0.image_index < 6)))) { s0.image_index = 6; }
if ($t((((s0.image_index >= 5) && (s0.farding == 1))))) {
s0.boop = 2;
$F.s_play.call(s0,(16/*s_baby_acid1*/),0.9,1);
s0.farding = 2;
}
if ($t((((s0.image_index >= 12) && (s0.farding == 2))))) {
s0.boop = 2;
$F.s_play.call(s0,(17/*s_baby_acid2*/),0.9,1);
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (188/*s_farding*/);
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.farding = 3;
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t(((($f.distance_to_object.call(s1,s0) < 45) && (s1.id != s0.id))))) { $F.give_pill_effects.call(s1,s0.pillType,s1.type); }
}
}
if ($t(((s0.image_index >= 18.5)))) {
s0.image_index = 0;
s0.farding = 0;
}
} else {
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
}
});
$EV("o_baby","Alarm","0",function(){ const s0 = this;
{
s0.baby_speed = s0.baby_speed_normal;
}
});
$EV("o_baby_BBF","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BBF","Create_0");
s0.type = 11;
s0.image_speed = 0.2;
s0.canbeshoveled = false;
s0.canbepilled = false;
s0.invincible = true;
s0.inflate = false;
s0.replicable = false;
}
});
$EV("o_baby_BBF","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BBF","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_BBF","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((((!($t(s0.inflate))) && (s0.image_index >= 12))))) {
$F.s_play.call(s0,(10/*s_bbf_inflate*/),1,1);
s0.inflate = true;
}
if ($t(((s0.image_index > ((s0.image_number - 1)))))) {
$F.instance_explode.call(s0,false,true,true,false,(11/*s_bbf_explosion*/));
$f.instance_destroy.call(s0);
}
s0.image_speed = $F.gn.call(s0,0.2);
}
});
$EV("o_baby_BBobby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_BBobby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BBobby","Create_0");
s0.type = 2;
s0.shoottype = s0.type;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
if ($t(((($G.challengeType == 1) || ($G.challengeType == 2))))) { s0.damage = 25; }
}
});
$EV("o_baby_BBobby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BBobby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_BBobby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_BallofBandages","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BallofBandages","Create_0");
s0.type = 42;
s0.maxhp = 400;
s0.hp = 400;
s0.timer = 0;
s0.timer2 = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.bloodtype = (181/*s_blood_charmed*/);
s0.explosiontype = (164/*blood_explosion_charmed*/);
s0.replicable = false;
}
});
$EV("o_baby_BallofBandages","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BallofBandages","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_BallofBandages","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.strong == 2)))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > 60)))) {
s0.timer = 0;
if ($t(((s0.hp < s0.maxhp)))) { s0.hp += 10; }
}
}
s0.timer2 += $F.gn.call(s0,1);
if ($t(((s0.timer2 > 70)))) {
var evil = $f.collision_rectangle.call(s0,s0.x,((s0.y - 45) - 4),(s0.x + ((((100 + ((90 * s0.smart)))) * s0.image_xscale))),(((s0.y - 45)) + 4),(81/*o_enemy*/),false,true);
if ($t(((evil == (-(4)))))) { evil = $f.collision_rectangle.call(s0,s0.x,(((s0.y + 45)) - 4),(s0.x + ((((100 + ((90 * s0.smart)))) * s0.image_xscale))),((s0.y + 45) + 4),(81/*o_enemy*/),false,true); }
if ($t(((((((((evil != (-(4))) && (evil.x < (($B.room_width - 10)))) && (evil.charmed == (-(1)))) && (evil.teleporting <= 0)) && (evil.pushed == 0)) && (evil.pulledByBOB == 0)) && (!($t(evil.boss))))))) {
s0.boop = 3;
if ($t(((evil.y > s0.y)))) { evil.pusheddir = 90; } else { evil.pusheddir = 270; }
evil.pushed = 1;
evil.pulledByBOB = 210;
$F.s_play.call(s0,(23/*s_bandages*/),1.1,1.33);
}
s0.timer2 = 0;
}
if ($t(((s0.hp > 300)))) { s0.image_index = 0; } else { if ($t(((s0.hp > 200)))) { s0.image_index = 1; } else { if ($t(((s0.hp > 100)))) { s0.image_index = 2; } else { s0.image_index = 3; } } }
}
});
$EV("o_baby_BobsBrain","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BobsBrain","Create_0");
s0.type = 5;
s0.timer = 0;
s0.timer2 = 0;
s0.scale = 0.33;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.bloodtype = (174/*s_blood_green*/);
s0.explosiontype = (162/*blood_explosion_green*/);
s0.replicable = false;
}
});
$EV("o_baby_BobsBrain","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BobsBrain","Draw_0");
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,178,239,189),0,0);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(s0.boop * 0.33));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_BobsBrain","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
s0.timer += $F.gn.call(s0,1);
s0.timer2 += 1;
if ($t(((s0.timer >= 800)))) {
if ($t(((!($t(s0.attacked)))))) {
$F.s_play.call(s0,(31/*s_growing*/),1,1);
s0.attacked = true;
}
if ($t(((s0.scale < 1)))) { s0.scale += $F.gn.call(s0,0.015); }
if ($t((((!($t(s0.danger))) && (s0.scale > 0.9))))) {
if ($t(((((s0.timer2 % $F.gp.call(s0,60))) == 0)))) { s0.boop = 0.5; }
var evil = $f.collision_rectangle.call(s0,(s0.x - 30),(s0.y - 5),(s0.x + 30),(s0.y + 5),(81/*o_enemy*/),false,true);
if ($t(((((evil != (-(4))) && (evil.charmed == (-(1)))) && (evil.teleporting <= 0))))) {
s0.invincible = true;
s0.canbeshoveled = false;
s0.canbepilled = false;
s0.danger = true;
s0.timer = (-(200));
}
}
} else {
if ($t((s0.shoveled))) { $f.instance_destroy.call(s0); }
if ($t(((((s0.timer > 0) && (s0.strong == 2)) && (s0.timer < 800))))) { s0.timer = 800; }
if ($t((s0.danger))) {
s0.invincible = true;
if ($t(((((s0.timer2 % $F.gp.call(s0,10))) == 0)))) {
s0.boop = 1.5;
$F.s_play.call(s0,(193/*s_beep*/),1.33,1.33);
}
if ($t(((s0.timer > (-(140)))))) {
$F.instance_explode.call(s0,false,true,true,true,(30/*s_boom*/));
$f.instance_destroy.call(s0);
}
} else { if ($t(((((s0.timer2 % $F.gp.call(s0,120))) == 0)))) {
s0.boop = 0.5;
} }
}
}
});
$EV("o_baby_BrainWorm","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_BrainWorm","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BrainWorm","Create_0");
s0.type = 41;
s0.shoottype = s0.type;
s0.shootspeed = 77;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
s0.bloodtype = (176/*s_blood_steven*/);
s0.explosiontype = (169/*blood_mini_steven*/);
}
});
$EV("o_baby_BrainWorm","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_BrainWorm","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_BrainWorm","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby","Collision","tear_normal",function(){ const s0 = this;
{
if ($t(($X.other.friendly))) {
if ($t((($t($X.other.fiery) && $t(s0.extinguished))))) {
if ($t(((!($t($X.other.blueFire)))))) {
s0.boop = 2;
s0.extinguished = false;
s0.frozen = 0;
$F.s_play.call(s0,(97/*s_tear_fiery*/),0.66,1);
}
if ($t(($X.other.blueFire))) {
s0.boop = 2;
s0.strong = 2;
s0.extinguished = false;
s0.frozen = 0;
$F.s_play.call(s0,(97/*s_tear_fiery*/),0.66,1);
}
}
if ($t((($X.other.sprite_index == (159/*tear_tornado*/))))) { $F.baby_extinguish.call(s0); }
}
if ($t((((((!($t($X.other.friendly))) && (!($t($X.other.dead)))) && (s0.hp > 0)) && $t(s0.canbeseen))))) {
if ($t((((($t($X.other.frozen) && (!($t(s0.immunedToFrozen)))) && $t((((!($t(s0.immunedToFiery))) || $t((($t(s0.immunedToFiery) && $t(s0.extinguished)))))))) && (s0.shadowDefense == 0))))) {
if ($t(((!($t(s0.invincible)))))) { $F.baby_freeze.call(s0,$X.other.hitsound,$X.other.frozenPower); }
} else {
var dm = $X.other.dmg;
var fireSprite = (197/*s_flameburst*/);
if ($t(($X.other.blueFire))) { fireSprite = (198/*s_flameburst_blue*/); }
var fireBlend = $X.other.image_blend;
if ($t(($X.other.negative))) { fireBlend = 0; }
if ($t(($X.other.fiery))) {
if ($t(($X.other.blueFire))) { dm = ($X.other.dmg * 3); } else { dm = ($X.other.dmg * 2); }
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = fireSprite;
s0.a.image_speed = $F.gn.call(s0,0.425);
s0.a.image_xscale = 1.33;
s0.a.image_blend = fireBlend;
if ($t((s0.immunedToFiery))) {
dm = 0;
if ($t((s0.extinguished))) {
if ($t(((!($t($X.other.blueFire)))))) {
s0.boop = 2;
s0.extinguished = false;
s0.frozen = 0;
$F.s_play.call(s0,(97/*s_tear_fiery*/),0.66,1);
}
if ($t(($X.other.blueFire))) {
s0.boop = 2;
s0.strong = 2;
s0.extinguished = false;
s0.frozen = 0;
$F.s_play.call(s0,(97/*s_tear_fiery*/),0.66,1);
}
}
}
}
$F.hit_baby.call(s0,dm,$X.other.hitsound);
}
$X.other.dead = true;
}
}
});
$EV("o_baby","Create","0",function(){ const s0 = this;
{
s0.maxhp = 60;
s0.hp = 60;
if ($t(($G.hardmode))) {
s0.maxhp = 40;
s0.hp = 40;
}
s0.shadowDefense = 0;
s0.shadowGlow = 0;
s0.type = 2;
s0.shoottype = (-(1));
s0.hittimer = 0;
s0.canbeseen = true;
s0.canbeshoveled = true;
s0.invincible = false;
s0.strong = 1;
s0.strongsmooth = 1;
s0.excited = 0;
s0.boostedbyhallowedground = 0;
s0.damage = 1;
s0.canbepilled = true;
s0.goodpilled = false;
s0.badpilled = false;
s0.powerpilled = false;
s0.smartpilled = false;
s0.somethingWrong = false;
s0.frozen = 0;
s0.hittimerfrozen = 0;
s0.immunedToFrozen = false;
s0.immunedToFiery = false;
s0.extinguished = false;
s0.smart = false;
s0.smartByBook = false;
s0.smartFromHGround = false;
s0.plutoAngle = 1;
s0.launching = 0;
s0.canbelaunched = false;
s0.shoveled = false;
s0.shoveled_offset = 0;
s0.boop = 2;
s0.danger = false;
s0.target = (-(4));
s0.floaty = false;
s0.ftimer = 0;
s0.f = 0;
s0.ftimer2 = 0;
s0.f2 = 0;
s0.timer = 0;
s0.attacked = false;
s0.baby_speed_normal = 0.1;
s0.baby_speed = 0.1;
(s0.alarm ??= [])[0] = 1;
s0.pilled = 0;
s0.pillname = "";
s0.usedPills = 0;
s0.stable = true;
s0.bloodtype = (172/*s_blood*/);
s0.explosiontype = (166/*blood_mini*/);
s0.image_xscale_smooth = 1;
s0.scale = 1;
s0.heatAura = 0;
s0.minecart = false;
s0.actualX = s0.x;
s0.actualY = s0.y;
s0.touchedByMouse = false;
s0.topRail = 0;
s0.bottomRail = $B.room_height;
s0.packed = false;
s0.dontLeaveSpot = false;
s0.ghostSmooth = 0;
s0.ghostIndex = 0;
s0.ghostTimer = 60;
s0.ghostAttacked = false;
s0.ghostDanger = false;
if ($t((($G.challengeType == 3)))) { s0.image_alpha = 0; }
s0.myBoomerang = (-(4));
s0.flipped = false;
s0.replicable = true;
}
});
$EV("o_baby_CrispyBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_CrispyBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_CrispyBaby","Create_0");
s0.type = 28;
s0.shoottype = s0.type;
s0.shootspeed = 100;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
s0.immunedToFiery = true;
}
});
$EV("o_baby_CrispyBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_CrispyBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_CrispyBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((((s0.strong == 1) && $t(s0.extinguished))))) { s0.sprite_index = (102/*baby_crispy_extinguished*/); }
if ($t((((s0.strong == 1) && (!($t(s0.extinguished))))))) { s0.sprite_index = (101/*baby_crispy*/); }
if ($t((((s0.sprite_index != (103/*baby_crispy_blue*/)) && (s0.strong == 2))))) { s0.sprite_index = (103/*baby_crispy_blue*/); }
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_CubeofMeat","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_CubeofMeat","Create_0");
s0.type = 4;
s0.maxhp = 400;
s0.hp = 400;
s0.timer = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.replicable = false;
}
});
$EV("o_baby_CubeofMeat","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_CubeofMeat","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_CubeofMeat","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.strong == 2)))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > 60)))) {
s0.timer = 0;
if ($t(((s0.hp < s0.maxhp)))) { s0.hp += 10; }
}
}
if ($t(((s0.hp > 300)))) { s0.image_index = 0; } else { if ($t(((s0.hp > 200)))) { s0.image_index = 1; } else { if ($t(((s0.hp > 100)))) { s0.image_index = 2; } else { s0.image_index = 3; } } }
}
});
$EV("o_baby_CursedBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_CursedBaby","Create_0");
s0.type = 46;
s0.timer = 800;
s0.baby_speed_normal = $f.choose.call(s0,0.12,0.14,0.15);
s0.replicable = false;
}
});
$EV("o_baby_CursedBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_CursedBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_CursedBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 1250)))) {
if ($t(((s0.image_index > 6.5)))) { s0.image_index = 0; }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
s0.attacked = false;
}
if ($t(((s0.timer >= 1250)))) {
if ($t(((s0.image_index < 8)))) { s0.image_index = 8; }
}
if ($t((((((s0.timer >= 1280) && ($G.bossLevel == "")) && (!($t($G.noHearts)))) && (!($t(s0.attacked))))))) {
$F.s_play.call(s0,(3/*s_cursed_producing*/),0.9,1.1);
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
var heartScale = ($t((($f.ds_list_size.call(s0,$oi(15).mycurses) < 3))) ? $f.ds_list_size.call(s0,$oi(15).mycurses) : 3);
s0.a.image_xscale = ((0.7 + ((0.3 * heartScale))) + (($t(((s0.strong == 2))) ? 0.25 : 0)));
s0.a.image_yscale = ((0.7 + ((0.3 * heartScale))) + (($t(((s0.strong == 2))) ? 0.25 : 0)));
s0.a.value = ((25 + ((25 * heartScale))) + (($t(((s0.strong == 2))) ? 50 : 0)));
if ($t((s0.smart))) { s0.a.toBrazil = true; }
s0.attacked = true;
}
if ($t(((s0.timer > 1280)))) {
s0.image_speed = $F.gn.call(s0,0.13);
if ($t(((s0.image_index >= 17)))) {
var resettimer = (((($f.irandom_range.call(s0,(-(600)),(-(200))) + $f.ceil.call(s0,$F.boost.call(s0,400)))) - ((120 * $f.instance_number.call(s0,(25/*o_baby_LilCHAD*/))))) - ((240 * $f.instance_number.call(s0,(55/*o_baby_DoubleBaby*/)))));
if ($t(((resettimer >= 1245)))) { s0.timer = 1245; } else { s0.timer = resettimer; }
s0.attacked = false;
}
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
s0.scale = ($t((($f.ds_list_size.call(s0,$oi(15).mycurses) < 3))) ? ((0.4 + ((0.2 * $f.ds_list_size.call(s0,$oi(15).mycurses))))) : 1);
}
});
$EV("o_baby_Custom","Alarm","10",function(){ const s0 = this;
{
if ($t(((!($t(s0.default_dangersense)))))) { return; }
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Custom","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Custom","Create_0");
s0.type = 2;
s0.shoottype = s0.type;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
s0.default_ai = 1;
s0.default_dangersense = 1;
s0.default_draw = 1;
s0.state_idle = 7;
s0.state_shoot = 13;
}
});
$EV("o_baby_Custom","Draw","0",function(){ const s0 = this;
{
if ($t(((!($t(s0.default_draw)))))) { return; }
$inh(s0,"o_baby_Custom","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Custom","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((!($t(s0.default_ai)))))) { return; }
$F.isShootingBaby.call(s0,s0.state_idle,s0.state_shoot);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_DemonBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_DemonBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_DemonBaby","Create_0");
s0.type = 22;
s0.shoottype = s0.type;
s0.shootspeed = 36;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.065,0.075,0.085);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 35;
}
});
$EV("o_baby_DemonBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_DemonBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_DemonBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t(((s0.danger == false)))) { s0.image_xscale = 1; }
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_Deserter","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Deserter","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Deserter","Create_0");
s0.type = 27;
s0.shoottype = s0.type;
s0.shootspeed = 85;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 35;
s0.immunedToFiery = true;
}
});
$EV("o_baby_Deserter","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Deserter","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Deserter","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,3,9);
if ($t((((s0.sprite_index == (99/*baby_deserter*/)) && (s0.strong == 2))))) { s0.sprite_index = (100/*baby_deserter_blue*/); }
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby","Destroy","0",function(){ const s0 = this;
{
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((s1.target == s0.id)))) { s1.target = (-(4)); }
}
for (const s1 of $with(s0, ((19/*o_tear*/)))) {
if ($t(((s1.boomerangOrigin == s0.id)))) { s1.boomerangOrigin = (-(1)); }
}
if ($t(((s0.frozen < 180)))) {
if ($t(((((s0.actualX > 180) && (s0.actualX < $oi(15).levelBorder)) && (!($t(s0.dontLeaveSpot))))))) {
s0.spt = $F.clear_spot.call(s0,(-(22)),(-(40)),0);
if ($t((((((!($t(s0.shoveled))) && $t(s0.canbeshoveled)) && $t(s0.canbepilled)) && (!($t(s0.invincible))))))) { s0.spt.memoryOfTheFallen = s0.type; }
}
if ($t(((!($t(s0.packed)))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
if ($t((((s0.shoottype == 25) && (!($t($oi(15).level_finished))))))) {
s0.gh = $F.instance_create.call(s0,((($B.room_width + 170)) - s0.x),((($B.room_height + 35)) - s0.y),(105/*explosion*/));
s0.gh.sprite_index = (185/*poof_hallowed_ground*/);
$F.s_play.call(s0,(115/*s_fly_impact*/),0.8,0.9);
}
if ($t((s0.shoveled))) {
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(8/*s_baby_poof*/),0.8,0.9);
if ($t(((((($t($F.check_item.call(s0,0,0)) && (s0.shoveled_offset < (-(5)))) && ($G.bossLevel == "")) && (!($t($G.noHearts)))) && (s0.type != 38))))) {
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
s0.a.image_xscale = 0.66;
s0.a.image_yscale = 0.66;
s0.a.value = 25;
}
} else {
s0.a.sprite_index = s0.explosiontype;
if ($t(((($G.gameover == 0) && (!($t($f.instance_exists.call(s0,(104/*o_reward*/))))))))) { $F.s_play.call(s0,(4/*s_baby_hit*/),0.8,0.9); }
if ($t(((((s0.type != 11) && (s0.type != 31)) && (s0.x < $oi(15).levelBorder))))) {
for (s0.i = 0; (s0.i < 3); s0.i += 1) {
s0.s = $F.instance_create.call(s0,(s0.x + $f.random_range.call(s0,(-(4)),4)),(s0.y + $f.random_range.call(s0,(-(8)),(-(2)))),(111/*blood*/));
s0.s.sprite_index = s0.bloodtype;
}
}
}
}
}
}
});
$EV("o_baby_DoubleBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_DoubleBaby","Create_0");
s0.type = 33;
s0.timer = 800;
s0.baby_speed_normal = $f.choose.call(s0,0.12,0.14,0.15);
s0.replicable = false;
}
});
$EV("o_baby_DoubleBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_DoubleBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_DoubleBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 1250)))) {
if ($t(((s0.image_index > 9.5)))) { s0.image_index = 0; }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
s0.attacked = false;
}
if ($t(((s0.timer >= 1250)))) {
if ($t(((s0.image_index < 11)))) { s0.image_index = 11; }
}
if ($t((((((s0.timer >= 1280) && ($G.bossLevel == "")) && (!($t($G.noHearts)))) && (!($t(s0.attacked))))))) {
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.6,0.9);
s0.a = $F.instance_create.call(s0,(s0.x + 15),(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = 72;
s0.a.speed = 1;
s0.b = $F.instance_create.call(s0,(s0.x - 15),(s0.y - 8),(77/*o_pickup_heart*/));
s0.b.limit = (s0.y + 10);
s0.b.direction = 108;
s0.b.speed = 1;
if ($t(((s0.strong == 2)))) {
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.value = 100;
s0.b.image_xscale = 1.33;
s0.b.image_yscale = 1.33;
s0.b.value = 75;
}
if ($t((s0.smart))) {
s0.a.toBrazil = true;
s0.b.toBrazil = true;
}
s0.attacked = true;
}
if ($t(((s0.timer > 1250)))) {
s0.image_speed = $F.gn.call(s0,0.13);
if ($t(((s0.image_index >= 20)))) {
var resettimer = (((($f.irandom_range.call(s0,(-(600)),(-(200))) + $f.ceil.call(s0,$F.boost.call(s0,400)))) - ((120 * $f.instance_number.call(s0,(25/*o_baby_LilCHAD*/))))) - ((240 * $f.instance_number.call(s0,(55/*o_baby_DoubleBaby*/)))));
if ($t(((resettimer >= 1245)))) { s0.timer = 1245; } else { s0.timer = resettimer; }
s0.attacked = false;
}
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby","Draw","0",function(){ const s0 = this;
{
if ($t((((s0.shoottype == 25) || $t((((s0.type == 13) && (s0.shoottypeBack == 25)))))))) { s0.ghostSmooth += ((((1 - s0.ghostSmooth)) * 0.1)); } else { s0.ghostSmooth += ((((0 - s0.ghostSmooth)) * 0.1)); }
var ghostSprite = (96/*baby_abel_ghost*/);
if ($t((s0.smart))) { ghostSprite = (97/*baby_abel_ghostSmart*/); }
if ($t(((s0.ghostSmooth > 0)))) { $f.draw_sprite_ext.call(s0,ghostSprite,s0.ghostIndex,(810 - s0.x),(395 - s0.y),(-(s0.image_xscale)),(1.5 - ((0.5 * s0.ghostSmooth))),s0.image_angle,s0.image_blend,(s0.image_alpha * s0.ghostSmooth)); }
if ($t((($t((((((((((($G.mouse_type == 1) || ($G.mouse_type <= (-(1)))) || $t(((($t(((($G.mouse_type == s0.type) && $t($F.isDefensiveBaby.call(s0,s0.type))))) && (s0.hp <= 300)) && (!($t($F.check_item.call(s0,0,15)))))))) || $t((((($G.mouse_type == s0.type) && $t((((((s0.hp < s0.maxhp) || (s0.excited < 0)) || $t(s0.somethingWrong)) || $t(s0.extinguished))))) && $t($F.check_item.call(s0,0,15)))))) || ($G.mouse_type == 1000)) || ($G.mouse_type == 1003)) || ($G.mouse_type == 1005)) || $t(((($G.mouse_type == 1009) && ($G.babyPacked == (-(1))))))) || $t(((($G.mouse_type == 1016) && (s0.shoottype != (-(1))))))))) && $t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0)))))) { $f.draw_sprite_ext.call(s0,(1/*s_white*/),0,(s0.x - 22),(s0.y - 40),1,1,0,s0.image_blend,1); }
if ($t(((!($t(s0.minecart)))))) { $f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.y,(0.66 * s0.image_xscale),(0.66 * s0.image_yscale),0,s0.image_blend,(0.33 * s0.image_alpha)); }
if ($t(((s0.type == 10)))) { $f.draw_sprite_ext.call(s0,(119/*baby_hallowed_ground_glow*/),$oi(15).image_index,s0.x,(s0.y + s0.f),1,1,0,s0.image_blend,1); } else { if ($t((s0.boostedbyhallowedground))) { $f.draw_sprite_ext.call(s0,(119/*baby_hallowed_ground_glow*/),$oi(15).image_index,s0.x,(s0.y + s0.f),0.66,0.66,0,s0.image_blend,1); } }
if ($t(((s0.strong == 2)))) { $f.draw_sprite_ext.call(s0,(125/*s_baby_strong*/),$oi(15).image_index,s0.x,s0.y,0.75,0.75,0,s0.image_blend,1); }
if ($t(((((s0.pilled > 0) && $t(s0.powerpilled)) && (!($t(s0.smartpilled))))))) { $f.draw_sprite_ext.call(s0,(126/*s_baby_strong_ray*/),$oi(15).image_index,s0.x,s0.y,(1.5 - ((((0.75 * s0.pilled)) / 60))),5,0,s0.image_blend,(s0.pilled / 60)); }
if ($t((((s0.pilled > 0) && $t(s0.smartpilled))))) { $f.draw_sprite_ext.call(s0,(128/*s_baby_smart_ray*/),$oi(15).image_index,s0.x,s0.y,(1.5 - ((((0.75 * s0.pilled)) / 60))),5,0,s0.image_blend,(s0.pilled / 60)); }
if ($t((($t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0)) && $t($F.check_item.call(s0,0,19)))))) { $f.draw_sprite_ext.call(s0,(124/*s_baby_flip*/),$oi(15).image_index,s0.x,s0.y,0.9,0.9,0,s0.image_blend,1); }
if ($t((((($t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0)) && $t($F.check_item.call(s0,0,3))) && (s0.hp > 0)) && $t(s0.canbelaunched))))) {
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),0,(s0.x - 25),(s0.y - 38),1,1,s0.image_angle,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),(1 + ((s0.launching / 2))),(s0.x - 25),(s0.y - 38),1,1,s0.image_angle,(65280),(s0.launching / 80));
$F.d3d_set_fog.call(s0,true,(16777215),0,0);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,(s0.x + 1),(s0.y + 1),1);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,(s0.x + 1),(s0.y - 1),1);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,(s0.x - 1),(s0.y + 1),1);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,(s0.x - 1),(s0.y - 1),1);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
var sh = 0;
if ($t(((s0.shoveled_offset > 0)))) { sh = s0.shoveled_offset; } else { sh = 0; }
if ($t(((((((((s0.pilled > 0) && (s0.type != 4)) && (s0.type != 21)) && (s0.type != 23)) && (s0.type != 29)) && (s0.type != 35)) && (s0.type != 42))))) {
s0.altindex = 0;
if ($t((s0.goodpilled))) { s0.altindex = (((s0.type * 3)) - 6); }
if ($t((s0.badpilled))) { s0.altindex = (((s0.type * 3)) - 5); }
if ($t((($t((((s0.type == 27) || (s0.type == 28)))) && (s0.strong == 2))))) { $F.draw_baby.call(s0,(68/*s_baby_alt_blue*/),(s0.altindex - 75),s0.x,s0.y,s0.image_alpha); } else { $F.draw_baby.call(s0,(66/*s_baby_alt*/),s0.altindex,s0.x,s0.y,s0.image_alpha); }
} else {
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_alpha);
}
if ($t((((s0.hittimer > 0) && (s0.pilled == 0))))) {
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,0,0),0,0);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.hittimer);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t((s0.shoveled))) {
var spec;
if ($t(($F.check_item.call(s0,0,0)))) { spec = 1; } else { spec = 0; }
$f.draw_sprite_ext.call(s0,(314/*s_shoveling*/),spec,((s0.x + 20) + ((sh * 5))),(s0.y - 36),1,1,((-(40)) - ((sh * 50))),s0.image_blend,s0.image_alpha);
}
if ($t((((s0.pilled > 0) && (!($t(s0.smartpilled))))))) { $F.text.call(s0,s0.x,(((s0.y - 60)) + ((s0.pilled * 0.5))),s0.pillname,16777215,(s0.pilled / 60)); }
}
});
$EV("o_baby_DryBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_DryBaby","Create_0");
s0.type = 26;
s0.maxhp = 400;
s0.hp = 400;
s0.timer2 = 0;
s0.timer = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.canbelaunched = true;
s0.replicable = false;
}
});
$EV("o_baby_DryBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_DryBaby","Draw_0");
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,0,0),0,0);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(((1 - ((s0.hp / s0.maxhp)))) * 0.5));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_DryBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.strong == 2)))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > 60)))) {
s0.timer = 0;
if ($t(((s0.hp < s0.maxhp)))) { s0.hp += 10; }
}
}
(s0.timer2++);
if ($t(((((s0.timer2 % ((20 + $f.round.call(s0,(s0.hp / 5)))))) == 0)))) { s0.boop = 0.66; }
s0.image_speed = (0.05 + ((((1 - ((s0.hp / s0.maxhp)))) * 0.2)));
}
});
$EV("o_baby_FartingBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_FartingBaby","Create_0");
s0.type = 12;
s0.maxhp = 160;
s0.hp = 160;
s0.timer = 0;
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.farding = 0;
s0.bloodtype = (174/*s_blood_green*/);
s0.explosiontype = (162/*blood_explosion_green*/);
s0.replicable = false;
}
});
$EV("o_baby_FartingBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_FartingBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_FartingBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
var shyman = $f.collision_rectangle.call(s0,(s0.x - 30),(s0.y - 6),(s0.x + 30),(s0.y + 6),(102/*o_mrShy*/),false,true);
if ($t(((($t((((s0.hittimer > 0) || $t(((((shyman != (-(4))) && (shyman.charmed == (-(1)))) && (shyman.pushed == 0))))))) && (s0.farding == 0)) && (!($t(s0.shoveled))))))) { s0.farding = 1; }
if ($t((s0.stable))) {
if ($t((((s0.farding == 0) && (s0.image_index >= 4.75))))) { s0.image_index = 0; }
}
if ($t(((s0.farding >= 1)))) {
s0.image_speed = $F.gn.call(s0,(s0.baby_speed * 2));
if ($t(((s0.image_index < 6)))) { s0.image_index = 6; }
if ($t((((s0.image_index >= 12) && (s0.farding == 1))))) {
var fartable = [];
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((!($t(s1.canbepushed)))))) {
$f.array_push.call(s1,fartable,s1.id);
s1.canbepushed = true;
}
}
$F.instance_fart.call(s0,true,(((s0.strong - 1)) * 30),true);
for (var i = 0; (i < $f.array_length.call(s0,fartable)); (i++)) {
for (const s1 of $with(s0, (fartable[i]))) { s1.canbepushed = false; }
}
s0.farding = 2;
}
if ($t(((s0.image_index >= 16)))) {
s0.image_index = 0;
s0.farding = 0;
}
} else {
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
}
});
$EV("o_baby_FiendBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_FiendBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_FiendBaby","Create_0");
s0.type = 39;
s0.shoottype = s0.type;
s0.shootspeed = 140;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 40;
}
});
$EV("o_baby_FiendBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_FiendBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_FiendBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_Fistuloid","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Fistuloid","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Fistuloid","Create_0");
s0.maxhp = 200;
s0.hp = 200;
s0.type = 34;
s0.shoottype = s0.type;
s0.shootspeed = 80;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.06,0.07,0.08,0.09);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
s0.canbelaunched = true;
}
});
$EV("o_baby_Fistuloid","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Fistuloid","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Fistuloid","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_FreezerBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_FreezerBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_FreezerBaby","Create_0");
s0.type = 9;
s0.shoottype = s0.type;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
s0.bloodtype = (173/*s_blood_frozen*/);
s0.explosiontype = (167/*blood_mini_frozen*/);
s0.immunedToFrozen = true;
}
});
$EV("o_baby_FreezerBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_FreezerBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_FreezerBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_GhostBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_GhostBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_GhostBaby","Create_0");
s0.type = 19;
s0.shoottype = s0.type;
s0.shootspeed = 90;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
s0.bloodtype = (177/*s_blood_specter*/);
s0.explosiontype = (170/*blood_mini_specter*/);
}
});
$EV("o_baby_GhostBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_GhostBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_GhostBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_HallowedGround","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_HallowedGround","Create_0");
s0.type = 10;
s0.maxhp = 160;
s0.hp = 160;
s0.timer = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.bloodtype = (175/*s_blood_holy*/);
s0.explosiontype = (185/*poof_hallowed_ground*/);
s0.replicable = false;
}
});
$EV("o_baby_HallowedGround","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_HallowedGround","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_HallowedGround","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
}
});
$EV("o_baby_HarlequinBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_HarlequinBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_HarlequinBaby","Create_0");
s0.type = 7;
s0.shoottype = s0.type;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
}
});
$EV("o_baby_HarlequinBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_HarlequinBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_HarlequinBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_Imp","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Imp","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Imp","Create_0");
s0.maxhp = 20;
s0.hp = 20;
s0.type = 38;
s0.shoottype = s0.type;
s0.shootspeed = 60;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.05,0.06,0.07,0.08);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 16;
}
});
$EV("o_baby_Imp","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Imp","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Imp","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,3,7);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_JuicySack","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_JuicySack","Create_0");
s0.type = 35;
s0.maxhp = 400;
s0.hp = 400;
s0.timer = 0;
s0.timer2 = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.bloodtype = (177/*s_blood_specter*/);
s0.explosiontype = (170/*blood_mini_specter*/);
s0.replicable = false;
s0.image_speed = 0;
}
});
$EV("o_baby_JuicySack","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_JuicySack","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_JuicySack","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
var _health = (1 - ((s0.hp / s0.maxhp)));
var regen = (1 + ((s0.strong > 1)));
var image = $f.clamp.call(s0,(s0.image_number * _health),0,s0.image_number);
s0.timer += $F.gn.call(s0,regen);
if ($t((s0.hittimer))) { s0.timer = 0; }
if ($t(((s0.timer > 60)))) {
s0.timer = 0;
if ($t(((s0.hp < s0.maxhp)))) { s0.hp += 10; }
}
s0.timer2 += $f.sign.call(s0,(1 + ((2 * _health))));
if ($t(((s0.timer2 > 90)))) {
s0.boop = 0.66;
s0.timer2 = 0;
}
if ($t((s0.stable))) {
if ($t((($f.floor.call(s0,image) != s0.image_index)))) {
$F.s_play.call(s0,(115/*s_fly_impact*/),0.9,1.2);
s0.boop = 3;
s0.timer2 = 0;
s0.image_index = $f.floor.call(s0,image);
}
}
}
});
$EV("o_baby_LilCHAD","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LilCHAD","Create_0");
s0.type = 3;
s0.timer = 800;
s0.baby_speed_normal = $f.choose.call(s0,0.12,0.14,0.15);
s0.replicable = false;
}
});
$EV("o_baby_LilCHAD","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LilCHAD","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_LilCHAD","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 1250)))) {
if ($t(((s0.image_index > 9.5)))) { s0.image_index = 0; }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
s0.attacked = false;
}
if ($t(((s0.timer >= 1250)))) {
if ($t(((s0.image_index < 11)))) { s0.image_index = 11; }
}
if ($t((((((s0.timer >= 1280) && ($G.bossLevel == "")) && (!($t($G.noHearts)))) && (!($t(s0.attacked))))))) {
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.6,0.9);
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
if ($t(((s0.strong == 2)))) {
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.value = 100;
}
if ($t((s0.smart))) { s0.a.toBrazil = true; }
s0.attacked = true;
}
if ($t(((s0.timer > 1280)))) {
s0.image_speed = $F.gn.call(s0,0.13);
if ($t(((s0.image_index >= 20)))) {
var resettimer = (((($f.irandom_range.call(s0,(-(600)),(-(200))) + $f.ceil.call(s0,$F.boost.call(s0,400)))) - ((120 * $f.instance_number.call(s0,(25/*o_baby_LilCHAD*/))))) - ((240 * $f.instance_number.call(s0,(55/*o_baby_DoubleBaby*/)))));
if ($t(((resettimer >= 1245)))) { s0.timer = 1245; } else { s0.timer = resettimer; }
s0.attacked = false;
}
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_LilKeeper","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_LilKeeper","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LilKeeper","Create_0");
s0.type = 44;
s0.shoottype = s0.type;
s0.shootspeed = 80;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.13,0.14,0.15);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
}
});
$EV("o_baby_LilKeeper","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LilKeeper","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_LilKeeper","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_LilLoki","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_LilLoki","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LilLoki","Create_0");
s0.type = 6;
s0.shoottype = s0.type;
s0.shootspeed = 55;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
}
});
$EV("o_baby_LilLoki","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LilLoki","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_LilLoki","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_LittleSteven","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_LittleSteven","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LittleSteven","Create_0");
s0.type = 14;
s0.shoottype = s0.type;
s0.shootspeed = 90;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
s0.bloodtype = (176/*s_blood_steven*/);
s0.explosiontype = (169/*blood_mini_steven*/);
}
});
$EV("o_baby_LittleSteven","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LittleSteven","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_LittleSteven","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_LostSoul","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LostSoul","Create_0");
s0.type = 32;
s0.maxhp = 1;
s0.hp = 1;
s0.baby_speed_normal = $f.choose.call(s0,0.05,0.06,0.07);
s0.bloodtype = (177/*s_blood_specter*/);
s0.explosiontype = (170/*blood_mini_specter*/);
s0.canbepilled = true;
s0.replicable = false;
}
});
$EV("o_baby_LostSoul","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_LostSoul","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_LostSoul","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
s0.image_speed = $F.gn.call(s0,(s0.baby_speed * 2));
if ($t((s0.shoveled))) { $f.instance_destroy.call(s0); }
}
});
$EV("o_baby_MongoBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
var babybehind = $f.collision_rectangle.call(s0,(s0.x - 50),(s0.y - 5),(s0.x + 5),(s0.y + 5),(23/*o_baby*/),false,true);
if ($t(((babybehind != (-(4)))))) {
if ($t(((babybehind.shoottype != (-(1)))))) {
s0.shoottypeBack = babybehind.shoottype;
if ($t((((!($t(s0.ghostSound))) && (s0.shoottypeBack == 25))))) {
s0.ghostSound = true;
$F.s_play.call(s0,(18/*s_baby_avel_ghost*/),0.8,1);
}
} else {
s0.shoottypeBack = 2;
s0.ghostSound = false;
}
} else {
s0.shoottypeBack = 2;
s0.ghostSound = false;
}
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_MongoBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_MongoBaby","Create_0");
s0.type = 13;
s0.shoottype = 2;
s0.shoottypeBack = 2;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
s0.ghostSound = false;
s0.replicable = false;
}
});
$EV("o_baby_MongoBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_MongoBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_MongoBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby","Mouse","0",function(){ const s0 = this;
{
if ($t(((($t($F.check_item.call(s0,0,3)) && (s0.hp > 0)) && $t(s0.canbelaunched))))) {
if ($t(((s0.launching == 0)))) { $F.s_play.call(s0,(34/*s_charger_precharge*/),0.9,0.9); }
s0.launching += $F.gn.call(s0,1);
}
}
});
$EV("o_baby","Mouse","11",function(){ const s0 = this;
{
if ($t((($t($F.check_item.call(s0,0,3)) && $t(s0.canbelaunched))))) {
if ($t(((s0.launching > 0)))) { $f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/)); }
s0.launching = 0;
}
}
});
$EV("o_baby","Mouse","4",function(){ const s0 = this;
{
$f.event_user.call(s0,1);
}
});
$EV("o_baby","Mouse","5",function(){ const s0 = this;
{
if ($t(($F.check_item.call(s0,0,19)))) {
if ($t(((s0.type == 5)))) {
s0.goodpilled = true;
s0.pilled = 30;
} else {
s0.image_xscale = (-(s0.image_xscale));
}
s0.flipped = (!($t(s0.flipped)));
s0.boop = 3;
$F.s_play.call(s0,(201/*s_switch*/),0.75,1);
}
}
});
$EV("o_baby","Mouse","54",function(){ const s0 = this;
{
if ($t((s0.touchedByMouse))) {
var rail = $f.instance_nearest.call(s0,(s0.x - 22),(s0.y - 40),(72/*o_rail*/));
if ($t(((rail != (-(4)))))) {
s0.actualX = (rail.x + 22);
s0.actualY = (rail.y + 40);
}
$F.s_play.call(s0,(50/*s_minecart2*/),0.8,1);
s0.touchedByMouse = false;
}
}
});
$EV("o_baby","Mouse","56",function(){ const s0 = this;
{
if ($t((s0.touchedByMouse))) {
var rail = $f.instance_nearest.call(s0,(s0.x - 22),(s0.y - 40),(72/*o_rail*/));
if ($t(((rail != (-(4)))))) {
s0.actualX = (rail.x + 22);
s0.actualY = (rail.y + 40);
}
$F.s_play.call(s0,(50/*s_minecart2*/),0.8,1);
s0.touchedByMouse = false;
}
}
});
$EV("o_baby","Mouse","7",function(){ const s0 = this;
{
if ($t(($G.is_mobile_val))) { $f.event_user.call(s0,1); }
if ($t((($t($F.check_item.call(s0,0,3)) && $t(s0.canbelaunched))))) {
if ($t(((s0.launching > 0)))) { $f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/)); }
s0.launching = 0;
}
}
});
$EV("o_baby_MultidimensionalBaby","Collision","tear_normal",function(){ const s0 = this;
{
for (const s1 of $with(s0, ($X.other))) {
if ($t((((!($t(s1.negative))) && (!($t(s1.dead))))))) {
$F.s_play.call(s1,(87/*s_tear_negative*/),0.6,0.9);
s0.boop = 1.5;
for (s1.i = 0; (s1.i < s0.strong); (s1.i++)) {
var xx = (((s1.x - ((4 * s0.strong)))) + ((8 * s1.i)));
if ($t(((s1.i == 2)))) { xx = (s1.x - ((4 * s0.strong))); }
var a = $f.instance_copy.call(s1,false);
a.x = xx;
a.y = (((s1.y - ((2 * s0.strong)))) + ((4 * s1.i)));
if ($t((s0.smart))) { a.psychic = true; } else { a.psychic = s1.psychic; }
a.negative = true;
a.hitlist = [];
if ($t((s0.somethingWrong))) {
if ($t(((s0.strong == 2)))) { a.direction = (((s1.direction - 90)) + ((180 * s1.i))); } else { a.direction = (s1.direction + 90); }
} else {
a.direction = s1.direction;
}
a.speed = (s1.speed * ((1 + ((s0.excited * 0.25)))));
}
if ($t((($t(s0.somethingWrong) && (s0.strong == 1))))) { s1.direction -= 90; }
if ($t((s0.smart))) { s1.psychic = true; }
s1.negative = true;
s1.speed *= ((1 + ((s0.excited * 0.25))));
}
}
}
});
$EV("o_baby_MultidimensionalBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_MultidimensionalBaby","Create_0");
s0.type = 15;
s0.maxhp = 160;
s0.hp = 160;
s0.timer = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.replicable = false;
}
});
$EV("o_baby_MultidimensionalBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_MultidimensionalBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_MultidimensionalBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.strong == 2)))) {

}
s0.image_speed = $F.gn.call(s0,0.05);
}
});
$EV("o_baby_MysteryEgg","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
s0.danger = $F.get_dangersense_style.call(s0,2);
}
});
$EV("o_baby_MysteryEgg","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_MysteryEgg","Create_0");
s0.type = 21;
s0.timer = 0;
s0.stage = 0;
s0.spawned = false;
s0.baby_speed_normal = $f.choose.call(s0,0.1,0.1125,0.125);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
s0.maxhp = 160;
s0.hp = 160;
s0.bloodtype = (179/*s_blood_orange*/);
s0.explosiontype = (171/*blood_mini_orange*/);
s0.replicable = false;
}
});
$EV("o_baby_MysteryEgg","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_MysteryEgg","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_MysteryEgg","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
if ($t(((!($t($oi(15).level_finished)))))) { s0.timer += $F.gn.call(s0,1); }
if ($t(((s0.stage == 0)))) {
if ($t(((s0.timer > ((((120 + ((s0.strong * 130)))) - $f.ceil.call(s0,$F.boost.call(s0,50)))))))) {
if ($t(((s0.image_index < 4)))) {
$F.s_play.call(s0,(93/*s_arc_bounce_start*/),0.7,0.9);
s0.image_index = 4;
}
if ($t(((s0.image_index >= 7.5)))) {
s0.stage = 1;
s0.timer = 0;
}
} else { if ($t(((s0.image_index > 3.5)))) {
s0.image_index = 0;
} }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
if ($t(((s0.stage == 1)))) {
if ($t(((s0.timer > ((((120 + ((s0.strong * 130)))) - $f.ceil.call(s0,$F.boost.call(s0,50)))))))) {
if ($t(((s0.image_index < 11)))) {
$F.s_play.call(s0,(93/*s_arc_bounce_start*/),0.9,1.1);
s0.image_index = 11;
}
if ($t(((s0.image_index >= 14.5)))) {
s0.stage = 2;
s0.timer = 0;
}
} else { if ($t(((s0.image_index > 10.5)))) {
s0.image_index = 7;
} }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
if ($t(((s0.stage == 2)))) {
if ($t((((s0.timer > ((((120 + ((s0.strong * 130)))) - $f.ceil.call(s0,$F.boost.call(s0,50))))) && $t(s0.danger))))) {
s0.stage = 3;
s0.image_speed = 0.125;
} else {
if ($t(((s0.image_index > 17.5)))) { s0.image_index = 14; }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
}
if ($t(((s0.stage == 3)))) {
s0.image_speed = 0.125;
if ($t(((s0.image_index < 18)))) { s0.image_index = 18; }
if ($t((((s0.image_index >= 20.5) && (!($t(s0.spawned))))))) {
s0.spawned = true;
$F.s_play.call(s0,(115/*s_fly_impact*/),0.8,1);
var yCh = 0;
if ($t(((s0.y < 90)))) { yCh = 86; } else { if ($t(((s0.y < 135)))) { yCh = 131; } else { if ($t(((s0.y < 180)))) { yCh = 176; } else { if ($t(((s0.y < 225)))) { yCh = 221; } else { if ($t(((s0.y < 270)))) { yCh = 266; } else { yCh = 311; } } } } }
s0.a = $F.instance_create.call(s0,s0.x,yCh,(105/*explosion*/));
s0.a.sprite_index = (171/*blood_mini_orange*/);
s0.a.image_speed = 0.66;
s0.a.image_blend = s0.image_blend;
if ($t(((s0.strong == 2)))) {
s0.ch = $F.instance_create.call(s0,s0.x,yCh,(84/*o_fatty*/));
s0.ch.charmed = 1;
s0.ch.maxhp = 300;
s0.ch.hp = 300;
s0.ch.damage = 30;
} else {
s0.ch = $F.instance_create.call(s0,s0.x,yCh,(82/*o_gaper*/));
s0.ch.charmed = 1;
s0.ch.maxhp = 100;
s0.ch.hp = 100;
s0.ch.damage = 20;
}
}
if ($t(((s0.image_index >= 25.5)))) {
s0.image_index = 0;
s0.timer = 0;
s0.stage = 0;
s0.spawned = false;
}
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = $F.gn.call(s0,s0.baby_speed); }
}
});
$EV("o_baby","Other","11",function(){ const s0 = this;
{
if ($t(((((($t($F.check_item.call(s0,0,15)) && ($G.mouse_type == s0.type)) && $t((((((s0.hp < s0.maxhp) || (s0.excited < 0)) || $t(s0.somethingWrong)) || $t(s0.extinguished))))) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled))))) {
s0.boop = 3;
s0.hp = s0.maxhp;
if ($t(((s0.excited < 0)))) { s0.excited = 0; }
if ($t(((s0.shoottype != (-(1)))))) { s0.shoottype = s0.type; }
s0.somethingWrong = false;
s0.extinguished = false;
$F.s_play.call(s0,(178/*s_pill_good*/),0.8,1);
$F.s_play.call(s0,(190/*s_baby_place*/),0.9,1);
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
} else { if ($t((((($t(((($G.mouse_type == s0.type) && $t($F.isDefensiveBaby.call(s0,s0.type))))) && (s0.hp <= 300)) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled))))) {
s0.boop = 3;
s0.hp = s0.maxhp;
$F.s_play.call(s0,(178/*s_pill_good*/),0.8,1);
$F.s_play.call(s0,(190/*s_baby_place*/),0.9,1);
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
} }
if ($t((((($G.mouse_type == 1) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled))))) {
$G.mouse_type = 0;
s0.shoveled_offset = 3;
s0.shoveled = true;
}
if ($t((((($G.mouse_type == 1000) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled))))) {
$F.update_cards_call.call(s0);
s0.shadowDefense = 400;
if ($t(((s0.type == 32)))) { $F.checkAchievement.call(s0,1016,true,false); }
s0.boop = 3;
s0.shadowGlow = 2;
$F.s_play.call(s0,(14/*s_baby_smart*/),0.8,1);
$G.mouse_type = 0;
}
if ($t((((($G.mouse_type == 1003) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled))))) {
$F.update_cards_call.call(s0);
s0.smartByBook = true;
s0.pilled = 60;
s0.boop = 3;
s0.goodpilled = true;
s0.smartpilled = true;
$F.s_play.call(s0,(14/*s_baby_smart*/),0.8,1);
$G.mouse_type = 0;
}
if ($t((((($G.mouse_type == 1005) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled))))) {
$F.update_cards_call.call(s0);
var bPrice = $F.get_baby_data.call(s0,"price",s0.type);
var bPrice2 = bPrice;
if ($t(((s0.type == 10)))) { bPrice = (300 + ((100 * (($f.instance_number.call(s0,(32/*o_baby_HallowedGround*/)) - 1))))); }
if ($t(($F.scr_check_greed_eye.call(s0,s0.type)))) { bPrice2 = $f.clamp.call(s0,(bPrice - 25),0,bPrice); }
if ($t(((($G.bossLevel == "") && (!($t($G.noHearts))))))) {
for (var i = 0; (i < ((bPrice2 / 25))); i += 1) {
var n = (360 / ((bPrice2 / 25)));
var a = $F.instance_create.call(s0,(s0.x + $f.lengthdir_x.call(s0,24,(n * i))),(s0.y + $f.lengthdir_y.call(s0,24,(n * i))),(77/*o_pickup_heart*/));
a.limit = (((s0.y + $f.lengthdir_y.call(s0,24,(n * i))) + 5) + $f.random.call(s0,16));
a.direction = (n * i);
a.speed = 1;
a.image_xscale = 0.66;
a.image_yscale = 0.66;
a.value = 25;
}
}
for (var i = 0; (i < ((((bPrice2 / 25)) + 5))); i += 1) {
var n = (360 / ((((bPrice2 / 25)) + 2)));
s0.bit = $F.shoot_tear.call(s0,(n * i),(-(1)),8,(((bPrice2 / 25)) * 15),1,(-(20)));
s0.bit.sprite_index = (136/*tear_red_strong*/);
}
$F.s_play.call(s0,(13/*s_baby_sacrifice*/),0.8,1);
$F.s_play.call(s0,$f.choose.call(s0,(109/*s_enemy_death_1*/),(110/*s_enemy_death_2*/),(111/*s_enemy_death_3*/)),0.8,1);
$G.shake = 6;
$oi(15).winalpha = 1;
$G.mouse_type = 0;
$f.instance_destroy.call(s0);
}
if ($t((((((($G.mouse_type == 1009) && (!($t(s0.shoveled)))) && $t(s0.canbeshoveled)) && ($G.babyPacked == (-(1)))) && (s0.type != 32))))) {
var a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(51/*s_teleportIn*/),0.9,1);
if ($t((((s0.type == 28) || (s0.type == 29))))) { $F.s_play.call(s0,(97/*s_tear_fiery*/),0.66,1); }
$G.babyPacked = s0.type;
$G.babyPackedhp = s0.hp;
$G.babyPackedSmart = s0.smartByBook;
$G.babyPackedStrong = s0.strong;
$G.babyPackedExcited = s0.excited;
$G.babyPackedExtinguished = s0.extinguished;
$G.babyPackedShadowShield = s0.shadowDefense;
$G.babyPackedShootType = s0.shoottype;
$G.mouse_type = 0;
s0.packed = true;
$f.instance_destroy.call(s0);
}
if ($t(((($G.mouse_type == 1016) && (s0.shoottype != (-(1))))))) {
if ($t((($G.dropper == (-(1)))))) {
$F.s_play.call(s0,(235/*s_dropper1*/),0.9,1);
$G.dropper = s0.shoottype;
} else {
$F.update_cards_call.call(s0);
$F.s_play.call(s0,(1/*s_dropper2*/),0.9,1);
if ($t((((s0.shoottype == 22) && (s0.image_xscale != 1))))) { s0.image_xscale = 1; }
s0.shoottype = $G.dropper;
if ($t(((s0.shoottype == 25)))) { $F.s_play.call(s0,(18/*s_baby_avel_ghost*/),0.8,1); }
s0.somethingWrong = true;
$G.dropper = (-(1));
}
s0.boop = 3;
$G.mouse_type = 0;
}
if ($t(((($G.mouse_type <= (-(1))) && $t(s0.canbepilled))))) {
if ($t(((s0.type == 24)))) {
if ($t(((s0.farding == 0)))) {
($G.usedPills++);
($oi(15).revealedpill ??= [])[($f.abs.call(s0,$G.mouse_type) - 1)] = true;
$f.ds_list_delete.call(s0,$oi(15).mypills,$G.lastclickedpill);
$F.update_pills.call(s0);
$F.s_play.call(s0,(190/*s_baby_place*/),0.9,1);
s0.farding = 1;
s0.pillType = $G.mouse_type;
}
} else {
($G.usedPills++);
($oi(15).revealedpill ??= [])[($f.abs.call(s0,$G.mouse_type) - 1)] = true;
$f.ds_list_delete.call(s0,$oi(15).mypills,$G.lastclickedpill);
$F.update_pills.call(s0);
s0.usedPills += 1;
if ($t(((s0.usedPills >= 3)))) { $F.checkAchievement.call(s0,24,true,false); }
$F.give_pill_effects.call(s0,$G.mouse_type,s0.type);
}
$G.mouse_type = 0;
}
}
});
$EV("o_baby_Parasitoid","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Parasitoid","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Parasitoid","Create_0");
s0.type = 40;
s0.shoottype = s0.type;
s0.shootspeed = 155;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 25;
}
});
$EV("o_baby_Parasitoid","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Parasitoid","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Parasitoid","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_PaschalCandle","Collision","tear_normal",function(){ const s0 = this;
{
for (const s1 of $with(s0, ($X.other))) {
if ($t(((!($t(s1.dead)))))) {
if ($t(((!($t(s0.extinguished)))))) {
s0.boop = 1.5;
if ($t(((s0.id != s1.affectedByCandle)))) {
if ($t((((s1.sprite_index == (159/*tear_tornado*/)) && (s0.strong == 1))))) {
$F.s_play.call(s1,$f.choose.call(s1,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.66,1);
s1.a = $F.instance_create.call(s1,s0.x,s0.y,(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
s0.boop = 2;
s0.extinguished = true;
} else { if ($t((s1.frozen))) {
$F.s_play.call(s1,$f.choose.call(s1,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.66,1);
s1.frozen = false;
s1.speed *= ((1 + ((s0.excited * 0.25))));
if ($t((s0.smart))) { s1.psychic = true; }
if ($t(((s1.sprite_index == (137/*tear_frozen*/))))) { s1.sprite_index = (133/*tear*/); }
if ($t(((s1.sprite_index == (138/*tear_frozen_strong*/))))) { s1.sprite_index = (134/*tear_strong*/); }
s1.hitsound = (79/*s_tear_splash*/);
s1.dependsondirection = false;
s1.affectedByCandle = s0.id;
} else { if ($t(((s1.sprite_index != (159/*tear_tornado*/))))) {
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
s1.dependsondirection = true;
s1.fiery = true;
if ($t(((s0.strong == 2)))) { s1.blueFire = true; }
s1.speed *= ((1 + ((s0.excited * 0.25))));
if ($t((s0.smart))) { s1.psychic = true; }
s1.hitsound = $f.choose.call(s1,(98/*s_tear_fiery_impact1*/),(99/*s_tear_fiery_impact2*/));
s1.affectedByCandle = s0.id;
} } }
}
} else { if ($t((s1.fiery))) {
if ($t(((!($t(s1.blueFire)))))) {
s0.boop = 2;
s0.extinguished = false;
s0.frozen = 0;
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
}
if ($t((s1.blueFire))) {
s0.boop = 2;
s0.strong = 2;
s0.extinguished = false;
s0.frozen = 0;
$F.s_play.call(s1,(97/*s_tear_fiery*/),0.66,1);
}
} }
}
}
}
});
$EV("o_baby_PaschalCandle","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_PaschalCandle","Create_0");
s0.type = 29;
s0.maxhp = 160;
s0.hp = 160;
s0.timer = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.image_speed = 0.05;
s0.immunedToFiery = true;
s0.replicable = false;
}
});
$EV("o_baby_PaschalCandle","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_PaschalCandle","Draw_0");
if ($t(((!($t(s0.extinguished)))))) {
var sh = 0;
if ($t(((s0.shoveled_offset > 0)))) { sh = s0.shoveled_offset; } else { sh = 0; }
var pillshake = 0;
if ($t((((s0.pilled > 0) && $t(s0.badpilled))))) {
if ($t(((((s0.pilled % 4)) == 0)))) { pillshake = (s0.pilled * 0.025); } else { pillshake = (s0.pilled * (-(0.025))); }
}
var fImage = (143/*tear_fiery*/);
if ($t(((s0.strong == 2)))) { fImage = (144/*tear_fiery_strong*/); }
$f.draw_sprite_ext.call(s0,fImage,$oi(15).image_index,(((s0.x + ((s0.image_xscale * 0.5))) + sh) + pillshake),(((s0.y + s0.f)) - 19),(((s0.image_xscale + (((s0.boop * 0.25) * s0.image_xscale)))) * 0.6),(((s0.image_yscale - ((s0.boop * 0.066)))) * 0.6),(s0.image_angle - ((90 * s0.image_xscale))),s0.image_blend,s0.image_alpha);
}
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_PaschalCandle","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.strong == 2)))) {

}
}
});
$EV("o_baby_Peeping","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Peeping","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Peeping","Create_0");
s0.type = 37;
s0.shoottype = s0.type;
s0.shootspeed = 125;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 30;
}
});
$EV("o_baby_Peeping","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Peeping","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Peeping","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_Pegasus","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Pegasus","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Pegasus","Create_0");
s0.type = 30;
s0.shoottype = s0.type;
s0.shootspeed = 115;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 30;
s0.bloodtype = (177/*s_blood_specter*/);
s0.explosiontype = (170/*blood_mini_specter*/);
}
});
$EV("o_baby_Pegasus","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Pegasus","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Pegasus","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_Pluto","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_Pluto","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Pluto","Create_0");
s0.type = 43;
s0.shoottype = s0.type;
s0.shootspeed = 20;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 12;
}
});
$EV("o_baby_Pluto","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Pluto","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Pluto","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((s0.smart))) {
for (const s1 of $with(s0, ((19/*o_tear*/)))) {
if ($t(((($f.distance_to_object.call(s1,s0) < 45) && (!($t(s1.friendly))))))) {
$F.s_play.call(s1,(23/*s_bandages*/),1.1,1.33);
s0.boop = 2;
s1.creator = s0.id;
var orbit = (4 + $f.random.call(s1,2));
s1.orbiting = orbit;
s1.lifespan = (150 + $f.random.call(s1,50));
s1.speed *= $f.choose.call(s1,(-(1)),1);
s1.friendly = true;
}
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_PsychicBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_PsychicBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_PsychicBaby","Create_0");
s0.type = 36;
s0.shoottype = s0.type;
s0.shootspeed = 60;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
s0.bloodtype = (177/*s_blood_specter*/);
s0.explosiontype = (170/*blood_mini_specter*/);
}
});
$EV("o_baby_PsychicBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_PsychicBaby","Draw_0");
$F.d3d_set_fog.call(s0,true,(16777215),0,0);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(s0.boop * 0.25));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_PsychicBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,3,7);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_RainbowBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_RainbowBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_RainbowBaby","Create_0");
s0.type = 17;
s0.shoottype = 2;
s0.shootspeed = 70;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
}
});
$EV("o_baby_RainbowBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_RainbowBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_RainbowBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_RedMaw","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_RedMaw","Create_0");
s0.type = 45;
s0.maxhp = 80;
s0.hp = 80;
s0.timer = 0;
s0.damage = 100;
s0.baby_speed_normal = $f.choose.call(s0,0.1,0.1025,0.105);
s0.replicable = false;
s0.attacking = false;
s0.toughtokill = 0;
}
});
$EV("o_baby_RedMaw","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_RedMaw","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_RedMaw","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((!($t(s0.toughtokill)))))) {
if ($t((((s0.timer > 0) && (s0.image_index < 11))))) { s0.image_index = 11; }
if ($t((((s0.timer == 0) && (s0.image_index >= 3.5))))) { s0.image_index = 0; }
}
if ($t(((s0.timer >= 1)))) { s0.timer += $F.gn.call(s0,1); }
if ($t(((s0.timer > 1000)))) {
if ($t(((($G.bossLevel == "") && (!($t($G.noHearts))))))) {
$F.s_play.call(s0,(178/*s_pill_good*/),0.6,0.9);
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
if ($t(((s0.strong == 2)))) {
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.value = 100;
}
if ($t((s0.smart))) { s0.a.toBrazil = true; }
}
s0.boop = 3;
s0.timer = 0;
}
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
if ($t((($t(s0.attacking) && (!($t(s0.toughtokill))))))) {
s0.image_speed = $F.gn.call(s0,(s0.baby_speed * 1.25));
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.timer == 0)))) {
$F.s_play.call(s0,$f.choose.call(s0,(136/*s_stoner_scream1*/),(137/*s_stoner_scream2*/)),0.9,1);
s0.timer = 1;
}
if ($t(((s0.target != (-(4)))))) {
if ($t((((s0.timer == 1) && (s0.image_index >= 7))))) {
$F.s_play.call(s0,(143/*s_whale_chew*/),0.85,1.1);
for (const s1 of $with(s0, (s0.target))) {
if ($t(((s1.hp <= 0)))) {
for (const s2 of $with(s1, (s0))) {
s2.boop = 2;
s2.timer = 0;
s2.toughtokill = 60;
}
} else {
if ($t(($F.instance_is.call(s1,s1,(67/*o_tile*/))))) {
s0.timer = 2;
s1.hp = 0;
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) {
if ($t((($t(s1.toughtokill) || (s1.greed == 0))))) {
$F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace");
for (const s2 of $with(s1, (s0))) {
s2.toughtokill = 60;
s2.timer = 0;
s2.boop = 2;
}
} else {
s1.dontSplit = true;
s1.hp = 0;
s0.timer = 2;
}
}
}
}
}
}
if ($t(((s0.image_index >= 10.5)))) {
if ($t(((s0.timer == 1)))) { s0.timer = 0; }
s0.attacking = false;
s0.target = (-(4));
}
}
s0.attacking = false;
if ($t((((s0.target != (-(4))) && (!($t(s0.toughtokill))))))) {
s0.attacking = true;
} else { if ($t(((!($t(s0.timer)))))) {
var baby = $F.check_for_enemy.call(s0,s0.x,s0.y,s0.x,(s0.y - 12),$f.clamp.call(s0,(s0.x + ((60 * s0.image_xscale))),90,($B.room_width - 16)),(s0.y + 5),1,true,s0.id);
if ($t(((baby != (-(4)))))) { s0.target = baby.id; }
} }
if ($t(((s0.toughtokill > 0)))) {
$F.print.call(s0,s0.image_index);
s0.toughtokill -= $F.gn.call(s0,1);
if ($t(((s0.image_index >= 9)))) {
s0.image_index = 0;
s0.boop = 3;
}
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) {
s0.image_speed = s0.baby_speed;
s0.timer = 0;
s0.attacking = 0;
}
}
});
$EV("o_baby_RubberSoul","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_RubberSoul","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_RubberSoul","Create_0");
s0.type = 18;
s0.shoottype = s0.type;
s0.shootspeed = 120;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 33;
s0.bloodtype = (179/*s_blood_orange*/);
s0.explosiontype = (171/*blood_mini_orange*/);
}
});
$EV("o_baby_RubberSoul","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_RubberSoul","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_RubberSoul","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,3,7);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_Snowball","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Snowball","Create_0");
s0.type = 31;
s0.image_speed = 0.2;
s0.canbeshoveled = false;
s0.canbepilled = false;
s0.invincible = true;
$F.s_play.call(s0,(85/*s_tear_snow*/),1,1);
s0.replicable = false;
}
});
$EV("o_baby_Snowball","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_Snowball","Draw_0");
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,178,239,189),0,0);
$F.draw_baby.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(s0.boop * 0.33));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_Snowball","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.image_index > ((s0.image_number - 1)))))) {
$F.instance_fart_frozen.call(s0,1,s0.x,(s0.y - 20));
$f.instance_destroy.call(s0);
}
s0.image_speed = $F.gn.call(s0,0.25);
}
});
$EV("o_baby_SpiderBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_SpiderBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_SpiderBaby","Create_0");
s0.type = 16;
s0.shoottype = s0.type;
s0.shootspeed = 140;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 40;
}
});
$EV("o_baby_SpiderBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_SpiderBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_SpiderBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,5,11);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_baby_SpikeBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_SpikeBaby","Create_0");
s0.type = 20;
s0.timer = 60;
s0.baby_speed_normal = $f.choose.call(s0,0.033,0.0425,0.05);
s0.danger = false;
s0.damage = 24;
s0.canbeseen = false;
s0.replicable = false;
}
});
$EV("o_baby_SpikeBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_SpikeBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_SpikeBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t((s0.stable))) {
var inst = $F.instance_target.call(s0,s0.x,s0.y,(-(1)),(-(1)),(-(1)),(-(1)),(81/*o_enemy*/),1,2,false,s0.id);
if ($t((((((inst != (-(4))) && ($f.point_distance.call(s0,s0.x,s0.y,inst.x,inst.y) < 25)) && (!($t(inst.flying)))) && (inst.charmed == (-(1))))))) {
s0.timer += $F.gn.call(s0,1);
s0.image_speed = $F.gn.call(s0,0.25);
if ($t(((s0.image_index < 3)))) { s0.image_index = 3; }
if ($t(((s0.timer > 36)))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((($f.point_distance.call(s1,s1.x,s1.y,s0.x,s0.y) < 25) && (!($t(s1.flying)))) && (s1.charmed == (-(1))))))) {
var dmg = (s0.damage + (((((s0.strong - 1)) * s0.damage) * 0.5)));
if ($t((($t($F.check_item.call(s1,0,18)) && (s1.hp <= dmg))))) { s1.killedBySpikes = true; }
$F.hit_enemy.call(s1,dmg,(96/*s_tear_specter_hit*/),"hitLegs");
}
}
s0.boop = 1.4;
s0.timer = (0 + $f.ceil.call(s0,$F.boost.call(s0,9)));
}
} else {
if ($t(((s0.image_index > 2.5)))) { s0.image_index = 0; }
s0.image_speed = $F.gn.call(s0,s0.baby_speed);
}
}
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = $F.gn.call(s0,s0.baby_speed); }
if ($t(((s0.shadowDefense > 0)))) { s0.canbeseen = true; } else { s0.canbeseen = false; }
}
});
$EV("o_baby_ToothNail","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_ToothNail","Create_0");
s0.type = 23;
s0.maxhp = 400;
s0.hp = 400;
s0.timer = 60;
s0.timer2 = 0;
s0.floaty = true;
s0.baby_speed_normal = 1;
s0.danger = false;
s0.damage = 24;
s0.stage = 0;
s0.replicable = false;
}
});
$EV("o_baby_ToothNail","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_ToothNail","Draw_0");
$F.draw_baby.call(s0,(93/*baby_toothNnail_Stages*/),s0.stage,s0.x,s0.y,1);
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_ToothNail","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
if ($t(((s0.strong == 2)))) {
s0.timer2 += $F.gn.call(s0,1);
if ($t(((s0.timer2 > 60)))) {
s0.timer2 = 0;
if ($t(((s0.hp < s0.maxhp)))) { s0.hp += 10; }
}
}
if ($t((s0.stable))) {
var inst = $F.instance_target.call(s0,s0.x,s0.y,(-(1)),(-(1)),(-(1)),(-(1)),(81/*o_enemy*/),1,2,false,s0.id);
if ($t(((((inst != (-(4))) && ($f.point_distance.call(s0,s0.x,s0.y,inst.x,inst.y) < 33)) && (inst.charmed == (-(1))))))) {
s0.timer += $F.gn.call(s0,1);
s0.image_speed = $F.gn.call(s0,0.25);
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.timer > 27)))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((($f.point_distance.call(s1,s1.x,s1.y,s0.x,s0.y) < 33) && (!($t(s1.fliesabovebabies)))) && (s1.charmed == (-(1))))))) {
var dmg = (s0.damage + (((((s0.strong - 1)) * s0.damage) * 0.5)));
if ($t((($t($F.check_item.call(s1,0,18)) && (s1.hp <= dmg))))) { s1.killedBySpikes = true; }
$F.hit_enemy.call(s1,dmg,(96/*s_tear_specter_hit*/),"hitFace");
}
}
s0.boop = 1.4;
s0.timer = (0 + $f.ceil.call(s0,$F.boost.call(s0,9)));
}
} else {
if ($t(((s0.image_index > 3.5)))) { s0.image_index = 0; }
s0.image_speed = $F.gn.call(s0,0.066);
}
}
if ($t(((s0.hp > 300)))) { s0.stage = 0; } else { if ($t(((s0.hp > 200)))) { s0.stage = 1; } else { if ($t(((s0.hp > 100)))) { s0.stage = 2; } else { s0.stage = 3; } } }
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = 0; }
}
});
$EV("o_baby_WizBaby","Alarm","10",function(){ const s0 = this;
{
(s0.alarm ??= [])[10] = $F.gp.call(s0,30);
$F.get_danger_timer.call(s0);
}
});
$EV("o_baby_WizBaby","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_WizBaby","Create_0");
s0.type = 8;
s0.shoottype = s0.type;
s0.shootspeed = 45;
s0.timer = (s0.shootspeed - 10);
s0.baby_speed_normal = $f.choose.call(s0,0.07,0.08,0.09,0.1,0.11);
s0.danger = false;
(s0.alarm ??= [])[10] = 30;
s0.damage = 20;
}
});
$EV("o_baby_WizBaby","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_baby_WizBaby","Draw_0");
$F.draw_baby_post.call(s0);
}
});
$EV("o_baby_WizBaby","Step","0",function(){ const s0 = this;
{
$F.whatbabyshoulddo.call(s0);
$F.isShootingBaby.call(s0,7,13);
if ($t((($t($oi(15).level_finished) && (!($t(s0.shoveled))))))) { s0.image_speed = s0.baby_speed; }
}
});
$EV("o_background","CleanUp","0",function(){ const s0 = this;
{
$f.ds_list_destroy.call(s0,s0.enemiestodraw);
}
});
$EV("o_background","Create","0",function(){ const s0 = this;
{
s0.timercards = 0;
s0.scale = 1.25;
s0.alpha = 1;
s0.readysetcry = 0;
s0.choosencards = true;
s0.timer = (-(80));
(s0.soundmybabies ??= [])[6] = false;
(s0.soundmycurses ??= [])[($G.ingameCurses + 1)] = false;
(s0.soundavailablebabies ??= [])[($G.ingameBabies + 1)] = false;
(s0.soundchargers ??= [])[6] = false;
s0.soundstartbutton = false;
s0.soundactivebutton = false;
s0.soundscrollup = false;
s0.soundscrolldown = false;
s0.soundscrollupitem = false;
s0.soundscrolldownitem = false;
s0.soundscrollupactive = false;
s0.soundscrolldownactive = false;
s0.music_choice = (-(1));
s0.scrollmode = 0;
s0.scrollmode2 = 0;
s0.scrollmodeactive = 0;
s0.scrollscreentoshowmonster = 180;
s0.lookingforsomeone = false;
s0.enemiestodraw = $f.ds_list_create.call(s0);
s0.enemiestodrawdata = "";
s0.level_sprite = (321/*level1_back*/);
s0.draggedAway = 0;
s0.drawdarkness = 1;
}
});
$EV("o_background","Draw","0",function(){ const s0 = this;
{
$f.draw_clear.call(s0,(0));
$f.draw_sprite.call(s0,s0.level_sprite,0,(s0.x - s0.scrollscreentoshowmonster),s0.y);
if ($t(((s0.timer > 175)))) {
if ($t((($G.bossLevel == "o_mega_plum")))) { $f.draw_sprite.call(s0,(326/*levelboss_border*/),0,495,($B.room_height / 2)); }
}
if ($t((((s0.draggedAway > 0) || ($G.gSpeed < 1))))) {
if ($t(((s0.draggedAway > 0)))) {
if ($t(((s0.draggedAway == 1)))) {
$oi(15).winalpha = 1;
$G.mouse_type = 0;
}
s0.draggedAway -= 1;
}
if ($t(($G.GFX))) {
$f.shader_set.call(s0,(0/*shBlackNWhite*/));
$f.draw_sprite.call(s0,s0.level_sprite,0,(s0.x - s0.scrollscreentoshowmonster),s0.y);
$f.shader_reset.call(s0);
}
}
for (const s1 of $with(s0, ((72/*o_rail*/)))) { $f.draw_sprite_ext.call(s1,s1.sprite_index,s1.image_index,s1.x,s1.y,s1.image_xscale,s1.image_yscale,s1.image_angle,s1.image_blend,s1.image_alpha); }
if ($t(($oi(15).salvation))) {
for (var i = 0; (i < 8); i += 1) { $f.draw_sprite.call(s0,(55/*s_salvation*/),$oi(15).image_index,(192 - s0.scrollscreentoshowmonster),(i * 64)); }
}
for (const s1 of $with(s0, ((111/*blood*/)))) { $f.draw_sprite_ext.call(s1,s1.sprite_index,s1.image_index,s1.x,s1.y,s1.image_xscale,s1.image_yscale,s1.image_angle,s1.image_blend,s1.image_alpha); }
for (const s1 of $with(s0, ((54/*o_baby_LostSoul*/)))) { $f.draw_sprite_ext.call(s1,(0/*s_spot*/),1,(s1.x - 22),(s1.y - 40),1,1,0,s1.image_blend,1); }
for (const s1 of $with(s0, ((74/*o_ladder*/)))) { $f.draw_self.call(s1); }
for (const s1 of $with(s0, ((73/*o_spike*/)))) { $f.draw_self.call(s1); }
for (const s1 of $with(s0, ((112/*web*/)))) { $f.draw_self.call(s1); }
for (const s1 of $with(s0, ((57/*o_baby_JuicySack*/)))) {
var scal = (0.6 * ((s1.strongsmooth - 1)));
$f.draw_sprite_ext.call(s1,(183/*s_web_giant*/),$oi(15).image_index,s1.x,(s1.y - 21),(1.25 + scal),(1.25 + scal),0,s1.image_blend,(0.5 * ((s1.hp / s1.maxhp))));
$f.draw_sprite_ext.call(s1,(183/*s_web_giant*/),$oi(15).image_index,s1.x,(s1.y - 14),((-(1.1)) - scal),((-(1.1)) - scal),90,s1.image_blend,(1 * ((s1.hp / s1.maxhp))));
}
for (const s1 of $with(s0, ((13/*o_firePit*/)))) { $f.draw_sprite_ext.call(s1,s1.sprite_index,s1.image_index,s1.x,s1.y,s1.image_xscale,s1.image_yscale,s1.image_angle,s1.image_blend,s1.image_alpha); }
for (const s1 of $with(s0, ((75/*o_teleport*/)))) {
$f.draw_sprite_ext.call(s1,s1.sprite_index,0,s1.x,s1.y,s1.image_xscale,s1.image_yscale,s1.image_angle,(16777215),1);
$f.draw_sprite_ext.call(s1,(311/*s_teleport_overlay*/),$oi(15).image_index,s1.x,s1.y,s1.image_xscale,s1.image_yscale,s1.image_angle,s1.image_blend,s1.image_alpha);
}
for (const s1 of $with(s0, ((32/*o_baby_HallowedGround*/)))) {
var scal = ((0.6 + ((0.4 * ((s1.strongsmooth - 1))))) + ((0.02 * s1.f2)));
$f.draw_sprite_ext.call(s1,(120/*baby_hallowed_ground_aura*/),0,s1.x,(s1.y - 13),scal,scal,0,s1.image_blend,0.33);
}
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t((s1.immunedToFiery))) {
var needsFire = 0;
for (s1.ii = 0; (s1.ii < $f.instance_number.call(s1,(23/*o_baby*/))); s1.ii += 1) {
var o = $f.instance_find.call(s1,(23/*o_baby*/),s1.ii);
if ($t((($t($f.collision_rectangle.call(s1,(s1.x - 55),(s1.y - 55),(s1.x + 55),(s1.y + 55),o,false,true)) && (o.frozen > 0))))) {
if ($t(((o.hittimerfrozen == 0)))) { o.hittimerfrozen = 2; }
o.frozen -= 1;
(needsFire++);
}
}
if ($t(((needsFire > 0)))) { s1.heatAura += ((((1 - s1.heatAura)) * $F.gn.call(s1,0.1))); } else { s1.heatAura += ((((0 - s1.heatAura)) * $F.gn.call(s1,0.1))); }
if ($t(((s1.heatAura > 0)))) { $f.draw_sprite_ext.call(s1,(132/*heat*/),$oi(15).image_index,s1.x,(s1.y - 13),1,1,0,(255),(s1.heatAura * 0.66)); }
}
if ($t((s1.smart))) {
var scal = (0.75 + ((0.02 * s1.f2)));
$f.draw_sprite_ext.call(s1,(123/*baby_smart*/),0,s1.x,s1.y,scal,(scal * 0.66),0,$f.make_colour_rgb.call(s1,248,65,208),0.75);
}
}
for (const s1 of $with(s0, ((35/*o_baby_MongoBaby*/)))) {
var babybehind = $f.collision_rectangle.call(s1,(s1.x - 50),(s1.y - 5),(s1.x + 5),(s1.y + 5),(23/*o_baby*/),false,true);
if ($t(((((babybehind != (-(4))) && (babybehind.shoottype != (-(1)))) && $t((((babybehind.type != 13) || $t((((babybehind.type == 13) && (babybehind.shoottype != 2))))))))))) {
$f.draw_sprite_ext.call(s1,(121/*baby_mongo_connected*/),$oi(15).image_index,s1.x,s1.y,1,0.66,0,s1.image_blend,(1 - ((0.1 * s1.f2))));
if ($t(((s1.shoottypeBack == 25)))) { $f.draw_sprite_ext.call(s1,(122/*baby_mongo_ghostly*/),$oi(15).image_index,((($B.room_width + 170)) - s1.x),((($B.room_height + 35)) - s1.y),(-(1)),0.66,0,s1.image_blend,(1 - ((0.1 * s1.f2)))); }
}
}
$f.draw_sprite.call(s0,s0.level_sprite,1,(s0.x - s0.scrollscreentoshowmonster),s0.y);
if ($t((((s0.draggedAway > 0) && $t($G.GFX))))) {
$f.shader_set.call(s0,(0/*shBlackNWhite*/));
$f.draw_sprite.call(s0,s0.level_sprite,1,(s0.x - s0.scrollscreentoshowmonster),s0.y);
$f.shader_reset.call(s0);
}
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t((s1.minecart))) { $f.draw_sprite_ext.call(s1,(308/*s_minecart*/),1,(s1.x - 22),(s1.y - 40),1,1,s1.image_angle,s1.image_blend,1); }
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) {
if ($t((s1.minecart))) { $f.draw_sprite_ext.call(s1,(308/*s_minecart*/),1,(s1.x - 22),(s1.y - 33),1,s1.image_yscale,s1.image_angle,s1.image_blend,1); }
}
for (const s1 of $with(s0, ((17/*o_spot*/)))) {
if ($t((s1.minecart))) { $f.draw_sprite_ext.call(s1,(308/*s_minecart*/),1,s1.x,s1.y,s1.image_xscale,s1.image_yscale,s1.image_angle,s1.image_blend,1); }
}
$F.draw_background.call(s0,(328/*shading*/),(s0.x - s0.scrollscreentoshowmonster),s0.y);
$F.draw_background_ext.call(s0,(328/*shading*/),(s0.x - s0.scrollscreentoshowmonster),s0.y,1,1,0,16777215,$oi(15).layered);
$F.draw_background_ext.call(s0,(328/*shading*/),(s0.x - s0.scrollscreentoshowmonster),s0.y,1,1,0,16777215,$oi(15).dangerlayer);
$F.draw_background_ext.call(s0,(329/*glowing_door*/),(((s0.x + 32)) - s0.scrollscreentoshowmonster),(s0.y + 140),1,1,0,16777215,($oi(15).dangerlayer * 0.66));
for (const s1 of $with(s0, ((103/*o_middle_horn*/)))) {
if ($t(((((s1.state == 4) && (s1.timer >= 50)) && (s1.myTileToPush != (-(4))))))) {
var xx = (s1.x - 22);
var yy = (s1.y - 18);
if ($t(((s1.timer >= 100)))) {
xx = (s1.x + 22);
yy = (s1.y - 30);
}
var pd = $f.point_distance.call(s1,xx,yy,s1.myTileToPush.x,(s1.myTileToPush.y - 8));
var pd2 = $f.point_direction.call(s1,xx,yy,s1.myTileToPush.x,(s1.myTileToPush.y - 8));
for (var i = 0; (i < pd); i += 16) { $f.draw_sprite_ext.call(s1,(295/*middle_horn_chain*/),0,(xx + $f.lengthdir_x.call(s1,i,pd2)),(yy + $f.lengthdir_y.call(s1,i,pd2)),1,(1 + (($f.sin.call(s1,((s1.timer * i) * 0.001)) * 0.2))),pd2,(16777215),1); }
for (const s2 of $with(s1, (s1.myTileToPush))) {
$F.d3d_set_fog.call(s2,true,$f.make_colour_rgb.call(s2,191,73,186),0,0);
$f.draw_sprite_ext.call(s2,s2.sprite_index,s2.image_index,s2.x,(((s2.y + s2.fallY)) - 1.5),(s2.image_xscale - (((s2.hittimer * 0.2) * s2.image_xscale))),(s2.image_yscale + ((s2.hittimer * 0.2))),s2.image_angle,(1/*s_white*/),(0.1 * s2.alpha));
$f.draw_sprite_ext.call(s2,s2.sprite_index,s2.image_index,s2.x,((s2.y + s2.fallY) + 1.5),(s2.image_xscale - (((s2.hittimer * 0.2) * s2.image_xscale))),(s2.image_yscale + ((s2.hittimer * 0.2))),s2.image_angle,(1/*s_white*/),(0.1 * s2.alpha));
$f.draw_sprite_ext.call(s2,s2.sprite_index,s2.image_index,(s2.x - 1.5),(s2.y + s2.fallY),(s2.image_xscale - (((s2.hittimer * 0.2) * s2.image_xscale))),(s2.image_yscale + ((s2.hittimer * 0.2))),s2.image_angle,(1/*s_white*/),(0.1 * s2.alpha));
$f.draw_sprite_ext.call(s2,s2.sprite_index,s2.image_index,(s2.x + 1.5),(s2.y + s2.fallY),(s2.image_xscale - (((s2.hittimer * 0.2) * s2.image_xscale))),(s2.image_yscale + ((s2.hittimer * 0.2))),s2.image_angle,(1/*s_white*/),(0.1 * s2.alpha));
$F.d3d_set_fog.call(s2,false,(16777215),0,0);
}
}
if ($t((((s1.state == 6) && (s1.timer < 60))))) {
for (var i = 0; (i < 360); i += 90) {
$F.d3d_set_fog.call(s1,true,$f.make_colour_rgb.call(s1,70,140,250),0,0);
$f.draw_sprite_ext.call(s1,s1.sprite_index,s1.image_index,(s1.x + $f.lengthdir_x.call(s1,(61 - s1.timer),(i + ((s1.timer * 2))))),(s1.y + $f.lengthdir_y.call(s1,(61 - s1.timer),(i + ((s1.timer * 2))))),s1.image_xscale,s1.image_yscale,s1.image_angle,(1/*s_white*/),(((s1.timer / 60)) * 0.33));
$f.draw_sprite_ext.call(s1,s1.sprite_index,s1.image_index,(s1.x + $f.lengthdir_x.call(s1,s1.timer,(i - ((s1.timer * 2))))),(s1.y + $f.lengthdir_y.call(s1,s1.timer,(i - ((s1.timer * 2))))),s1.image_xscale,s1.image_yscale,s1.image_angle,(1/*s_white*/),(((1 - ((s1.timer / 60)))) * 0.33));
$F.d3d_set_fog.call(s1,false,(16777215),0,0);
}
}
}
if ($t((((($t($oi(15).level_started) && (!($t($oi(15).level_finished)))) && (!($t($oi(15).paused)))) && ($G.chargerToken > 0))))) {
for (var i = 0; (i < 6); i += 1) {
var xx = (s0.x + 157);
var yy = ((s0.y + 85) + ((i * 45)));
if ($t(((!($t($oi(15).charger_alive[i])))))) {
if ($t(((((($G.cursorx > ((xx - 20))) && ($G.cursorx < ((xx + 20)))) && ($G.cursory > ((yy - 20)))) && ($G.cursory < yy))))) {
if ($t(((s0.soundchargers[i] == false)))) {
(s0.soundchargers ??= [])[i] = true;
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.8,1);
}
$f.draw_sprite_ext.call(s0,(315/*charger*/),0,xx,yy,1,1,0,(16777215),0.66);
$f.draw_sprite_ext.call(s0,(8/*ui_item_charger_token*/),0,(xx - 56),(yy - 40),1,1,0,(16777215),0.66);
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
$F.s_play.call(s0,(64/*s_restore_charger*/),0.8,1);
s0.ch = $F.instance_create.call(s0,xx,yy,(109/*o_charger*/));
s0.ch.myepicchargernumber = i;
var a = $F.instance_create.call(s0,xx,yy,(105/*explosion*/));
a.sprite_index = (184/*poof_baby*/);
($oi(15).charger_alive ??= [])[i] = true;
$G.chargerToken -= 1;
if ($t(((($G.challengeType == 0) && $t($f.file_exists.call(s0,$G.currentRunFile)))))) {
$F.json_open.call(s0,$G.currentRunFile);
$F.json_write.call(s0,("charger_alive" + $f.string.call(s0,i)),true);
$F.json_write.call(s0,"chargerToken",$G.chargerToken);
$F.json_close.call(s0);
}
}
} else {
(s0.soundchargers ??= [])[i] = false;
$f.draw_sprite_ext.call(s0,(315/*charger*/),0,xx,yy,1,1,0,(16777215),0.33);
}
}
}
}
if ($t(((!($t($oi(15).paused)))))) {
if ($t(((s0.timercards > 0)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,(s0.timercards * 0.33)); }
s0.lookingforsomeone = false;
if ($t((((((s0.scrollscreentoshowmonster > 5) && ($f.ds_list_size.call(s0,s0.enemiestodraw) > 0)) && ($G.bossLevel == "")) && ($G.challengeType != 3))))) {
for (var i = 0; (i < s0.maxenemies); i += 1) {
var mscale = $F.get_enemy_drawing_data.call(s0,$f.ds_list_find_value.call(s0,s0.enemiestodraw,i),"scale");
var ispeed = $F.get_enemy_drawing_data.call(s0,$f.ds_list_find_value.call(s0,s0.enemiestodraw,i),"speed");
var tostring = $f.sprite_get_name.call(s0,$f.ds_list_find_value.call(s0,s0.enemiestodraw,i));
var ename = $F.get_type_from_enemy.call(s0,$f.asset_get_index.call(s0,$f.string_delete.call(s0,tostring,($f.string_length.call(s0,tostring) - 4),5)));
var xx = (s0.enemyx[i] - s0.scrollscreentoshowmonster);
var yy = s0.enemyy[i];
if ($t((((((($G.cursorx > ((xx - 18))) && ($G.cursorx < ((xx + 18)))) && ($G.cursory > ((yy - 40)))) && ($G.cursory < ((yy + 5)))) && (!($t(s0.lookingforsomeone))))))) {
var txt = $F.loc.call(s0,("enemyDescription" + $f.string.call(s0,ename)));
if ($t(((!($t($oi(14).unlockedenemydescription[ename])))))) { txt = $F.loc.call(s0,"wasntEncountered"); }
$F.text.call(s0,((($B.room_width / 2)) - 7),((($B.room_height / 2)) + 146),$F.loc.call(s0,("enemyName" + $f.string.call(s0,ename))),16777215,s0.timercards);
$F.text.call(s0,((($B.room_width / 2)) - 7),((($B.room_height / 2)) + 160),txt,8421504,s0.timercards);
s0.lookingforsomeone = true;
}
var a = $f.min.call(s0,1,(s0.scrollscreentoshowmonster / 30));
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,xx,yy,(0.66 * mscale),(0.66 * mscale),0,s0.image_blend,(a * 0.33));
var spr = $f.ds_list_find_value.call(s0,s0.enemiestodraw,i);
if ($t(($f.sprite_exists.call(s0,spr)))) {
$f.draw_sprite_ext.call(s0,spr,s0.enemyindex[i],xx,yy,(1 * mscale),(1 * mscale),0,s0.image_blend,a);
if ($t(((s0.enemyindex[i] <= $f.sprite_get_number.call(s0,spr))))) { (s0.enemyindex ??= [])[i] += (s0.enemyspeed[i] * ispeed); } else { (s0.enemyindex ??= [])[i] = 0; }
}
}
}
}
}
});
$EV("o_background","Step","0",function(){ const s0 = this;
{
if ($t((((!($t($oi(15).paused))) && ($G.gameover == 0))))) {
if ($t((($t((((s0.timer < 50) || $t(s0.choosencards)))) && (s0.timer < 300))))) { (s0.timer++); }
if ($t(((s0.timer > 55)))) { s0.scrollscreentoshowmonster *= 0.966; }
if ($t(((s0.music_choice != (-(1)))))) {
$f.audio_sound_gain.call(s0,s0.music_choice,($G.volumeMusic * s0.timercards),0);
$f.audio_sound_pitch.call(s0,s0.music_choice,1.1);
}
if ($t(((!($t(s0.choosencards)))))) {
if ($t(((s0.timer == 49)))) {
if ($t(((!($t($G.fastMode)))))) { $F.s_play.call(s0,(202/*s_bookpageturn*/),1,1); }
s0.music_choice = $f.audio_play_sound.call(s0,(225/*mus_echoes*/),1,1);
$f.audio_sound_gain.call(s0,s0.music_choice,($G.volumeMusic * s0.timercards),0);
$f.audio_sound_pitch.call(s0,s0.music_choice,1.1);
}
if ($t(((s0.timer >= 50)))) {
s0.timercards = $f.lerp.call(s0,s0.timercards,1,0.05);
var col = 0;
var row = 0;
var _x = 350;
s0.i = (0 + s0.scrollmode);
while ($t(((s0.i < $f.ds_list_size.call(s0,$oi(15).availablebabies))))) {
var babyType = $f.ds_list_find_value.call(s0,$oi(15).availablebabies,s0.i);
var xx = ((((((_x - 220)) + col) + 50)) - ((50 * s0.timercards)));
var yy = (((((($B.room_height / 2)) - 160)) + row) + 50);
if ($t(((s0.i < ((25 + s0.scrollmode)))))) {
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
if ($t(((s0.soundavailablebabies[s0.i] == false)))) {
(s0.soundavailablebabies ??= [])[s0.i] = true;
$F.s_play.call(s0,(203/*snd_blip*/),0.8,1);
}
var chosen = 0;
for (s0.j = 0; (s0.j < $f.ds_list_size.call(s0,$oi(15).mybabies)); s0.j += 1) {
if ($t((($f.ds_list_find_index.call(s0,$oi(15).mybabies,babyType) != (-(1)))))) { chosen = 1; }
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) && (babyType != 999))))) {
if ($t((($f.ds_list_size.call(s0,$oi(15).mybabies) < $G.maxbabies)))) {
if ($t(((!($t(chosen)))))) {
$f.ds_list_add.call(s0,$oi(15).mybabies,babyType);
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
}
}
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(2))) && (babyType != 999))))) {
if ($t((chosen))) {
$f.ds_list_delete.call(s0,$oi(15).mybabies,$f.ds_list_find_index.call(s0,$oi(15).mybabies,babyType));
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
}
}
if ($t((($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2)))))) && (babyType == 999))))) {
$F.unlock_baby_desc.call(s0,$G.babyInTheMysteryGift);
$f.ds_list_insert.call(s0,$oi(15).availablebabies,$f.ds_list_find_index.call(s0,$oi(15).availablebabies,babyType),$G.babyInTheMysteryGift);
$f.ds_list_delete.call(s0,$oi(15).availablebabies,$f.ds_list_find_index.call(s0,$oi(15).availablebabies,999));
s0.a = $F.instance_create.call(s0,(xx + 22),(yy + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(178/*s_pill_good*/),0.6,0.8);
$F.s_play.call(s0,(63/*s_gift_unwrap*/),0.8,1);
$G.shake = 6;
}
} else {
(s0.soundavailablebabies ??= [])[s0.i] = false;
}
}
col += 45;
if ($t(((col >= 225)))) {
col = 0;
row += 45;
}
s0.i += 1;
}
var ctgx = ((((_x + 50)) - ((50 * s0.timercards))) - 100);
var ctgy = ((((($B.room_height / 2)) - 54)) + 50);
if ($t(((((($G.cursorx > ((ctgx - 131))) && ($G.cursorx < ((ctgx + 113)))) && ($G.cursory > ((ctgy - 140)))) && ($G.cursory < ((ctgy + 140))))))) {
if ($t((($t($f.mouse_wheel_up.call(s0)) && (s0.scrollmode > 0))))) { s0.scrollmode -= 5; }
if ($t((($t($f.mouse_wheel_down.call(s0)) && (((5 + ((s0.scrollmode / 5)))) < $f.ceil.call(s0,($f.ds_list_size.call(s0,$oi(15).availablebabies) / 5))))))) { s0.scrollmode += 5; }
}
if ($t(((((($G.cursorx >= ((ctgx + 113))) && ($G.cursorx < ((ctgx + 164)))) && ($G.cursory > ((ctgy - 140)))) && ($G.cursory < ((ctgy + 140))))))) {
if ($t((($t($f.mouse_wheel_up.call(s0)) && (s0.scrollmode2 > 0))))) { s0.scrollmode2 -= 1; }
if ($t((($t($f.mouse_wheel_down.call(s0)) && (((5 + s0.scrollmode2)) < (($f.ds_list_size.call(s0,$oi(15).myitemsTier1) + $f.ds_list_size.call(s0,$oi(15).myitemsTier2)))))))) { s0.scrollmode2 += 1; }
}
if ($t(((((($G.cursorx >= ((ctgx + 164))) && ($G.cursorx < ((ctgx + 215)))) && ($G.cursory > ((ctgy - 140)))) && ($G.cursory < ((ctgy + 140))))))) {
if ($t((($t($f.mouse_wheel_up.call(s0)) && (s0.scrollmodeactive > 0))))) { s0.scrollmodeactive -= 1; }
if ($t((($t($f.mouse_wheel_down.call(s0)) && (((5 + s0.scrollmodeactive)) < $f.ds_list_size.call(s0,$oi(15).myitemsActive)))))) { s0.scrollmodeactive += 1; }
}
if ($t(((s0.scrollmode > 0)))) {
s0.scrlx = ((((_x + 50)) - ((50 * s0.timercards))) - 108);
s0.scrly = (((((($B.room_height / 2)) - 53) - 118)) + 50);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrollup == false)))) {
s0.soundscrollup = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.scrollmode -= 5;
$F.s_play.call(s0,(195/*s_scroll_up*/),0.9,0.9);
}
} else {
s0.soundscrollup = false;
}
}
if ($t(((((5 + ((s0.scrollmode / 5)))) < $f.ceil.call(s0,($f.ds_list_size.call(s0,$oi(15).availablebabies) / 5)))))) {
s0.scrlx = ((((_x + 50)) - ((50 * s0.timercards))) - 108);
s0.scrly = (((((($B.room_height / 2)) - 50)) + 125) + 50);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrolldown == false)))) {
s0.soundscrolldown = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.scrollmode += 5;
$F.s_play.call(s0,(196/*s_scroll_down*/),0.9,0.9);
}
} else {
s0.soundscrolldown = false;
}
}
if ($t(((s0.scrollmode2 > 0)))) {
s0.scrlx = (((((_x + 50)) - ((50 * s0.timercards)))) + 38);
s0.scrly = (((((($B.room_height / 2)) - 53) - 118)) + 50);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrollupitem == false)))) {
s0.soundscrollupitem = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.scrollmode2 -= 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),0.9,0.9);
}
} else {
s0.soundscrollupitem = false;
}
}
if ($t(((((5 + s0.scrollmode2)) < (($f.ds_list_size.call(s0,$oi(15).myitemsTier1) + $f.ds_list_size.call(s0,$oi(15).myitemsTier2))))))) {
s0.scrlx = (((((_x + 50)) - ((50 * s0.timercards)))) + 38);
s0.scrly = (((((($B.room_height / 2)) - 50)) + 125) + 50);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrolldownitem == false)))) {
s0.soundscrolldownitem = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.scrollmode2 += 1;
$F.s_play.call(s0,(196/*s_scroll_down*/),0.9,0.9);
}
} else {
s0.soundscrolldownitem = false;
}
}
if ($t(((s0.scrollmodeactive > 0)))) {
s0.scrlx = (((((_x + 50)) - ((50 * s0.timercards)))) + 88);
s0.scrly = (((((($B.room_height / 2)) - 53) - 118)) + 50);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrollupactive == false)))) {
s0.soundscrollupactive = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.scrollmodeactive -= 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),0.9,0.9);
}
} else {
s0.soundscrollupactive = false;
}
}
if ($t(((((5 + s0.scrollmodeactive)) < $f.ds_list_size.call(s0,$oi(15).myitemsActive))))) {
s0.scrlx = (((((_x + 50)) - ((50 * s0.timercards)))) + 88);
s0.scrly = (((((($B.room_height / 2)) - 50)) + 125) + 50);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrolldownactive == false)))) {
s0.soundscrolldownactive = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.scrollmodeactive += 1;
$F.s_play.call(s0,(196/*s_scroll_down*/),0.9,0.9);
}
} else {
s0.soundscrolldownactive = false;
}
}
var itemsa = $f.ds_list_size.call(s0,$oi(15).myitemsActive);
var row2 = 0;
s0.i = (0 + s0.scrollmodeactive);
while ($t(((s0.i < itemsa)))) {
var xx = ((((((_x + 67) + 50)) - ((50 * s0.timercards)))) + 22);
var yy = ((((((($B.room_height / 2)) - 160)) + row2) + 22) + 50);
if ($t(((s0.i < ((5 + s0.scrollmodeactive)))))) {
if ($t(((((($G.cursorx > ((xx - 22))) && ($G.cursorx < ((xx + 22)))) && ($G.cursory > ((yy - 22)))) && ($G.cursory < ((yy + 22))))))) {
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
$F.s_play.call(s0,(91/*s_arc_bouncehard*/),0.9,0.9);
$G.currentActive = $f.ds_list_find_value.call(s0,$oi(15).myitemsActive,s0.i);
}
}
}
row2 += 45;
s0.i += 1;
}
if ($t((((itemsa > 0) && ($G.currentActive != (-(1))))))) {
if ($t(((((($G.cursorx > 0) && ($G.cursorx < 45)) && ($G.cursory > (($B.room_height - 45)))) && ($G.cursory < $B.room_height))))) {
if ($t(((s0.soundactivebutton == false)))) {
s0.soundactivebutton = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
$G.currentActive = (-(1));
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
}
} else {
s0.soundactivebutton = false;
}
}
for (s0.i = 0; (s0.i < $f.ds_list_size.call(s0,$oi(15).mybabies)); s0.i += 1) {
var xx = ((-(45)) + ((45 * s0.timercards)));
var yy = ((((($B.room_height / 2)) + ((s0.i * 45)))) - (($G.maxbabies * 22)));
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
if ($t(((s0.soundmybabies[s0.i] == false)))) {
(s0.soundmybabies ??= [])[s0.i] = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
$f.ds_list_delete.call(s0,$oi(15).mybabies,s0.i);
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
}
} else {
(s0.soundmybabies ??= [])[s0.i] = false;
}
}
if ($t((($f.ds_list_size.call(s0,$oi(15).mybabies) == $G.maxbabies)))) {
if ($t(((((($G.cursorx > 0) && ($G.cursorx < 81)) && ($G.cursory > 0)) && ($G.cursory < 62))))) {
if ($t(((s0.soundstartbutton == false)))) {
s0.soundstartbutton = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.choosencards = true;
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
}
} else {
s0.soundstartbutton = false;
}
}
}
} else {
s0.timercards = $f.lerp.call(s0,s0.timercards,0,0.05);
}
if ($t(((s0.timer == 100)))) {
if ($t(((!($t($G.fastMode)))))) { $F.s_play.call(s0,(200/*s_readysetcry*/),1,1); }
s0.readysetcry = 1;
s0.scale = 1.25;
}
if ($t(((s0.timer == 136)))) {
s0.readysetcry = 2;
s0.scale = 1.25;
}
if ($t(((s0.timer == 175)))) {
if ($t((($G.bossLevel == "")))) {
s0.readysetcry = 3;
s0.scale = 1.25;
$oi(15).music1 = $f.audio_play_sound.call(s0,$F.get_music.call(s0,0),1,1);
$f.audio_sound_gain.call(s0,$oi(15).music1,($G.volumeMusic * ((1 - $oi(15).layered))),0);
} else { if ($t((($t($f.instance_exists.call(s0,(15/*o_control*/))) && (!($t($oi(15).alarm[1]))))))) {
s0.scale = 1.25;
var mus_boss = (228/*mus_boss1*/);
if ($t((($G.bossLevel == "o_ragdoll")))) { mus_boss = (229/*mus_boss2*/); }
if ($t((($G.bossLevel == "o_middle_horn")))) { mus_boss = (230/*mus_boss3*/); }
$oi(15).music1 = $f.audio_play_sound.call(s0,mus_boss,1,1);
$f.audio_sound_gain.call(s0,$oi(15).music1,($G.volumeMusic * ((1 - $oi(15).layered))),0);
if ($t((($G.bossLevel == "o_mega_plum")))) {
s0.readysetcry = 0;
$F.instance_create.call(s0,($B.room_width - 77),((($B.room_height / 2)) + 40),(98/*o_mega_plum*/));
}
if ($t((($G.bossLevel == "o_ragdoll")))) {
s0.readysetcry = 3;
$F.instance_create.call(s0,($B.room_width + 200),((($B.room_height / 2)) + 40),(100/*o_ragdoll*/));
}
if ($t((($G.bossLevel == "o_middle_horn")))) {
s0.readysetcry = 3;
$F.instance_create.call(s0,($B.room_width - 75),($B.room_height / 2),(103/*o_middle_horn*/));
}
} }
}
if ($t(((s0.timer == 180)))) {
if ($t((($G.bossLevel == "")))) {
$oi(15).music2 = $f.audio_play_sound.call(s0,$F.get_music.call(s0,1),1,1);
$f.audio_sound_gain.call(s0,$oi(15).music2,($G.volumeMusic * $oi(15).layered),0);
}
}
if ($t(((s0.timer == 185)))) {
$oi(15).swarmloop = $f.audio_play_sound.call(s0,(116/*s_fly_loop*/),1,1);
$f.audio_sound_gain.call(s0,$oi(15).swarmloop,((($G.volumeMusic / 200)) * $oi(15).swarmlooplayer),0);
}
if ($t(((s0.timer > 236)))) { s0.alpha -= 0.025; }
if ($t((((s0.alpha <= 0.05) && (!($t($oi(15).level_started))))))) {
$oi(15).level_started = true;
if ($t(((!($t($G.noShovel)))))) {
s0.c = $F.instance_create.call(s0,s0.x,(s0.y + 315),(18/*o_card*/));
s0.c.offset_type = 1;
}
if ($t((($G.currentActive != (-(1)))))) {
s0.ac = $F.instance_create.call(s0,((s0.x + 45) + 22),((s0.y + 315) + 22),(18/*o_card*/));
s0.ac.offset_type = 1;
s0.ac.type = $G.currentActive;
s0.ac.image_index = ($G.currentActive - 1000);
s0.ac.sprite_index = (7/*ui_item_active*/);
s0.ac.price = $F.get_baby_data.call(s0,"price",$G.currentActive);
s0.ac.charge_max = $F.get_baby_data.call(s0,"charge",$G.currentActive);
s0.ac.charge = $F.get_baby_data.call(s0,"charge_status",$G.currentActive);
s0.ac.card_slot = (-(1));
if ($t((($G.currentActive == 1012)))) { s0.ac.canBeCharged = false; }
if ($t((($G.currentActive == 1015)))) {
s0.ac.canBeCharged = false;
s0.ac.canBeUsed = false;
$G.hearts += 150;
}
}
$F.update_cards.call(s0);
$F.update_pills.call(s0);
$F.update_starting_spots.call(s0);
if ($t(((!($t($G.noChargers)))))) {
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
if ($t(($oi(15).charger_alive[s0.i]))) {
s0.ch = $F.instance_create.call(s0,(s0.x + 157),((s0.y + 85) + ((s0.i * 45))),(109/*o_charger*/));
s0.ch.myepicchargernumber = s0.i;
s0.a = $F.instance_create.call(s0,(s0.x + 157),((s0.y + 85) + ((s0.i * 45))),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
}
}
}
for (const s1 of $with(s0, ((15/*o_control*/)))) { $f.event_user.call(s1,1); }
}
if ($t(((s0.scale > 1)))) { s0.scale -= 0.025; }
if ($t((((($t($G.fastMode) && $t(s0.choosencards)) && (s0.alpha > 0)) && (((s0.timer % 10)) != 0))))) { $f.event_perform.call(s0,(3),(0)); }
}
}
});
$EV("o_biter","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_biter","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 300;
s0.hp = 300;
s0.hpbaroffset = 57;
s0.speedmod = $f.random_range.call(s0,0.2,0.45);
s0.drawLayer = (256/*o_biter_layer*/);
s0.explodedsprite = (258/*o_biter_exploded*/);
s0.comingthroughlastframe = 3.5;
s0.toughtopush = true;
s0.greed = 3;
s0.damage = 10;
s0.draw_shadow = false;
s0.burstsound = 0;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_biter","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_biter","Step_0");
$F.check_pushed.call(s0,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 4)))) { s0.image_index = 0; }
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,s0.speedmod,true);
s0.canbeseen = false;
s0.immunedToWebs = true;
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t((((s0.burstsound == 0) && (s0.image_index <= 6))))) {
s0.burstsound = 1;
$F.s_play.call(s0,(122/*s_worm_burst_out*/),0.8,1);
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.8,1);
}
if ($t((((s0.burstsound == 1) && (s0.image_index >= 16))))) {
s0.burstsound = 0;
$F.s_play.call(s0,(122/*s_worm_burst_out*/),0.8,1);
}
if ($t((((s0.target != (-(4))) && (s0.image_index > 15.5))))) { s0.image_index = 11; }
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.image_index >= 13)))) {
if ($t(((s0.eatingtimer == 1)))) {
if ($t(((s0.target != (-(4)))))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.frost_bite.call(s1);
$F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/));
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace"); }
}
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((20 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((10 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
s0.canbeseen = true;
s0.immunedToWebs = false;
}
}
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else {
if ($t(((s0.image_index >= 16.5)))) { s0.attacking = false; }
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((20 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((10 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_card","Create","0",function(){ const s0 = this;
{
s0.offset = 0;
s0.alpha = 0;
s0.mouse_enter = false;
s0.type = 1;
s0.image_speed = 0;
s0.price = 0;
s0.charge = 1;
s0.charge_max = 1;
s0.charge_smooth = 0;
s0.charge_blink = 0;
s0.canBeCharged = true;
s0.canBeUsed = true;
s0.disposable = false;
s0.back_type = 0;
s0.offset_type = 0;
s0.offset_flip = 1;
s0.card_name = "???";
s0.pill_slot = 0;
s0.card_slot = 0;
s0.card_number = ($G.next_card_number++);
}
});
$EV("o_card","Draw","0",function(){ const s0 = this;
{
var actoff = 0;
var xx = s0.x;
var yy = s0.y;
if ($t(((s0.offset_type == 0)))) { xx = ((((s0.x + ((s0.offset * 5)))) - 5) - ((12 * s0.alpha))); }
if ($t(((s0.offset_type == 1)))) { yy = (s0.y + ((((((s0.offset * 5)) + ((8 * s0.alpha)))) * s0.offset_flip))); }
if ($t(((s0.type >= 1000)))) { actoff = 22; }
if ($t((((($G.cardStyle != 1) || $t($G.is_mobile_val)) || (s0.type != 1))))) {
$f.draw_sprite_ext.call(s0,(2/*ui_card_back*/),s0.back_type,(xx - actoff),(yy - actoff),s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.image_alpha);
$f.draw_sprite_ext.call(s0,(2/*ui_card_back*/),s0.back_type,(xx - actoff),(yy - actoff),s0.image_xscale,s0.image_yscale,s0.image_angle,(0),((s0.image_alpha * s0.alpha) * 0.66));
}
if ($t(($G.is_mobile_val))) {
if ($t(((($G.mouse_type == s0.type) && ($G.mouse_card_id == s0.id))))) { $f.draw_sprite_ext.call(s0,(3/*ui_card_empty*/),1,(xx - actoff),(yy - actoff),s0.image_xscale,s0.image_yscale,s0.image_angle,$f.merge_color.call(s0,(255),s0.image_blend,0.5),s0.image_alpha); }
}
if ($t((((s0.type == 1007) && ($G.friendBalled != (-(1))))))) {
$f.draw_sprite_ext.call(s0,(2/*ui_card_back*/),s0.back_type,(xx - actoff),(yy - actoff),s0.image_xscale,s0.image_yscale,s0.image_angle,(0),(s0.image_alpha * 0.66));
$f.draw_sprite_ext.call(s0,(119/*baby_hallowed_ground_glow*/),$oi(15).image_index,(((xx - actoff)) + 22),(((yy - actoff)) + 33),0.66,0.66,0,s0.image_blend,1);
}
var spec, spectype;
if ($t((((s0.type == 1) && $t($F.check_item.call(s0,0,0)))))) {
spec = (12/*ui_card_alt*/);
spectype = 0;
} else { if ($t((((s0.type == 1009) && ($G.babyPacked == (-(1))))))) {
spec = (12/*ui_card_alt*/);
spectype = 1;
} else { if ($t((((s0.type == 1012) && $t($F.check_item.call(s0,0,0)))))) {
spec = (12/*ui_card_alt*/);
spectype = 2;
} else {
spec = s0.sprite_index;
spectype = s0.image_index;
} } }
if ($t(((s0.type >= 10000)))) { $F.draw_enemyCard.call(s0,s0.type,xx,yy,(-(1)),1,s0.image_angle,s0.image_blend); } else { $f.draw_sprite_ext.call(s0,spec,spectype,xx,yy,1,1,s0.image_angle,s0.image_blend,s0.image_alpha); }
if ($t((((s0.alpha > 0.5) || $t((((s0.type == 1007) && ($G.friendBalled != (-(1)))))))))) {
if ($t(($G.GFX))) {
$f.shader_set.call(s0,(0/*shBlackNWhite*/));
if ($t(((s0.type >= 10000)))) { $F.draw_enemyCard.call(s0,s0.type,xx,yy,(-(1)),1,s0.image_angle,0); } else { $f.draw_sprite_ext.call(s0,spec,spectype,xx,yy,1,1,s0.image_angle,(0),s0.image_alpha); }
$f.shader_reset.call(s0);
}
}
if ($t((((s0.type == 1007) && ($G.friendBalled != (-(1))))))) { $F.draw_enemyCardFriendBall.call(s0,xx,yy,1); }
if ($t((((s0.type == 1009) && ($G.babyPacked != (-(1))))))) { $F.draw_babyPacked.call(s0,xx,yy,$G.babyPacked,1,1); }
if ($t((((s0.type == 1016) && ($G.dropper != (-(1))))))) { $F.draw_babyPacked.call(s0,xx,yy,$G.dropper,0,1); }
s0.charge_smooth += ((((s0.charge - s0.charge_smooth)) * 0.1));
s0.charge_blink += ((((0 - s0.charge_blink)) * 0.1));
if ($t(((((s0.type > 1) && (!($t(s0.disposable)))) && $t(s0.canBeUsed))))) {
var ch = (s0.charge_smooth / s0.charge_max);
$f.draw_sprite_ext.call(s0,(13/*ui_card_charge*/),0,(((xx + 49)) - actoff),(((yy + 22)) - actoff),1,1,0,s0.image_blend,s0.image_alpha);
$f.draw_sprite_ext.call(s0,(13/*ui_card_charge*/),(ch * 28),(((xx + 49)) - actoff),(((yy + 22)) - actoff),1,1,0,s0.image_blend,s0.image_alpha);
if ($t(((s0.charge_blink > 0)))) {
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,0,0),0,0);
$f.draw_sprite_ext.call(s0,(13/*ui_card_charge*/),(ch * 28),(((xx + 49)) - actoff),(((yy + 22)) - actoff),1,1,0,s0.image_blend,s0.charge_blink);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((s0.price > 0)))) {
var txt = 16777215;
if ($t((((s0.price > $G.hearts) || (s0.charge < s0.charge_max))))) { txt = 8421504; }
if ($t(((!($t($G.cardStyle)))))) {
var lowerY = (yy - actoff);
if ($t(((s0.offset_type == 1)))) { lowerY = ($B.room_height - 45); }
if ($t(($G.hardmode))) { $F.draw_price.call(s0,(((((-(18)) + ((2 * s0.offset)))) - ((2 * s0.alpha))) - actoff),lowerY,s0.price,txt,1,0); } else { $F.draw_price.call(s0,(xx - actoff),lowerY,s0.price,txt,1,0); }
} else {
var lowerY = yy;
if ($t(((s0.y > (($B.room_height / 2)))))) { lowerY = ($B.room_height - 45); }
if ($t(($G.hardmode))) { $F.draw_price.call(s0,(xx - actoff),(lowerY + 3),s0.price,txt,1,0); } else { $F.draw_price.call(s0,(xx - actoff),lowerY,s0.price,txt,1,0); }
}
}
}
if ($t(($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0)))) {
if ($t((($G.cardStyle == 0)))) {
$f.draw_set_halign.call(s0,(0));
if ($t(((s0.offset_type == 0)))) {
$F.text.call(s0,((((((xx + 55) + ((s0.offset * 5)))) - 5) - ((8 * s0.alpha))) - actoff),(((yy + 22)) - actoff),s0.card_name,8421504,1);
} else {
var cards = ($f.ds_list_size.call(s0,$oi(15).mybabies) + ((($G.pokeGo != (-(1))) && ($G.fallingresource == "hearts"))));
$F.text.call(s0,(3 + ((((cards >= 6)) * 43))),(((((yy - 7)) + ((s0.alpha * 2)))) - actoff),s0.card_name,8421504,1);
}
$f.draw_set_halign.call(s0,(1));
} else {
yy = 30;
if ($t(((s0.y > (($B.room_height / 2)))))) { yy = (-(30)); }
$F.text.call(s0,(((xx + 22)) - actoff),((((yy + 22) + yy)) - actoff),s0.card_name,8421504,1);
}
}
}
});
$EV("o_card","Step","0",function(){ const s0 = this;
{
var mousex = 0;
var mousey = 0;
var press = 0;
var touch = 0;
if ($t(($G.is_mobile_val))) {
touch = $F.get_nearest_touch.call(s0);
press = $f.device_mouse_check_button_pressed.call(s0,touch,(1));
mousex = $f.device_mouse_x.call(s0,touch);
mousey = $f.device_mouse_y.call(s0,touch);
} else {
press = $f.mouse_check_button_pressed.call(s0,(1));
mousex = $G.cursorx;
mousey = $G.cursory;
}
if ($t((($t(s0.mouse_enter) && ($G.mouse_type == 0))))) { s0.offset = $f.lerp.call(s0,s0.offset,1,0.2); }
if ($t(((!($t(s0.mouse_enter)))))) { s0.offset = $f.lerp.call(s0,s0.offset,0,0.2); }
var pressOnCard = ($t($f.position_meeting.call(s0,mousex,mousey,s0)) && $t(press));
if ($t((((!($t(pressOnCard))) && (!($t($G.consoleActive))))))) {
pressOnCard = ((($t((($t($F.__kbHit.call(s0,"shovel")) && (s0.type == 1)))) || $t((($t($F.__kbHit.call(s0,"active")) && (s0.card_slot == (-(1))))))) || $t((($t($F.__kbHit.call(s0,"slot"+s0.card_slot)) && (s0.card_slot > 0))))) || $t((((s0.type < 0) && $t((((($t((($t($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"Z"))) && (s0.pill_slot == 0)))) || $t((($t($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"X"))) && (s0.pill_slot == 1))))) || $t((($t($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"C"))) && (s0.pill_slot == 2))))) || $t((($t($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"V"))) && (s0.pill_slot == 3)))))))))));
if ($t((pressOnCard))) { $G.mouse_type = 0; }
}
var level_end = ($t($f.instance_exists.call(s0,(104/*o_reward*/))) && $t($oi(104).toBrazil));
var charged = ((s0.charge >= s0.charge_max) && $t(s0.canBeCharged));
var affordable = ($G.hearts >= s0.price);
var ready = ($t((($t(affordable) && $t(charged)))) || $t(s0.disposable));
if ($t((($t(ready) && (!($t(level_end))))))) {
if ($t((($t(pressOnCard) && $t(s0.canBeUsed))))) {
if ($t((($G.mouse_card_id != s0.id)))) {
if ($t(((s0.type == 1)))) { $F.s_play.call(s0,(192/*s_shovel_grab*/),0.8,0.8); } else { if ($t(((s0.type >= 1000)))) { $F.s_play.call(s0,(211/*s_active_grab*/),0.8,0.9); } else { $F.s_play.call(s0,(189/*s_baby_grab*/),0.85,1); } }
$G.mouse_type = s0.type;
$G.mouse_card_id = s0.id;
if ($t((($G.challengeType == 6)))) { $G.shapeFlip = 0; }
$G.lastclickedcard = s0.card_slot;
$G.lastclickedpill = s0.pill_slot;
for (const s1 of $with(s0, (s0.object_index))) { s1.mouse_enter = (s1.id == s0.id); }
} else {
for (const s1 of $with(s0, (s0.object_index))) { s1.mouse_enter = false; }
$G.mouse_type = 0;
}
}
}
if ($t((((($G.mouse_type != 0) || (!($t(ready)))) || $t(level_end))))) {
s0.alpha = $f.lerp.call(s0,s0.alpha,1,0.2);
if ($t((s0.mouse_enter))) { s0.mouse_enter = false; }
} else {
s0.alpha = $f.lerp.call(s0,s0.alpha,0,0.2);
}
if ($t(((((s0.type > 1) && $t(s0.canBeCharged)) && $t(s0.canBeUsed))))) {
if ($t((($t($F.check_item.call(s0,1,(0))) && $t((((s0.type < 1000) || (s0.type >= 10000)))))))) {
if ($t(((s0.charge < ((s0.charge_max * 2)))))) { s0.charge += $F.gn.call(s0,1); } else { s0.charge = (s0.charge_max * 2); }
} else { if ($t(((s0.charge < s0.charge_max)))) {
s0.charge += $F.gn.call(s0,1);
} else {
s0.charge = s0.charge_max;
} }
if ($t(((($f.round.call(s0,s0.charge) == ((s0.charge_max - 1))) || ($f.round.call(s0,s0.charge) == ((((s0.charge_max * 2)) - 1))))))) { $F.s_play.call(s0,(193/*s_beep*/),0.9,1); }
}
if ($t((((s0.type == 10) && (!($t(s0.disposable))))))) { s0.price = (300 + ((100 * $f.instance_number.call(s0,(32/*o_baby_HallowedGround*/))))); }
if ($t((((s0.type == 24) && (!($t(s0.disposable))))))) { s0.price = (100 + ((200 * $oi(15).acidBabies))); }
if ($t((((s0.type >= 1) && (s0.type < 1000))))) { s0.card_name = $F.loc.call(s0,("cardName" + $f.string.call(s0,s0.type))); }
if ($t((((s0.type >= 1000) && (s0.type < 10000))))) { s0.card_name = $F.loc.call(s0,("itActiveName" + $f.string.call(s0,(s0.type - 1000)))); }
if ($t(((s0.type >= 10000)))) { s0.card_name = $F.loc.call(s0,("enemyName" + $f.string.call(s0,(s0.type - 10000)))); }
if ($t(((s0.type <= (-(1)))))) {
if ($t(($oi(15).revealedpill[($f.abs.call(s0,s0.type) - 1)]))) { s0.card_name = $F.loc.call(s0,("pillName" + $f.string.call(s0,($f.abs.call(s0,s0.type) - 1)))); }
}
if ($t((((s0.type >= 1000) && (s0.type < 10000))))) { s0.depth = (-(999999)); } else { s0.depth = (-(999998)); }
;
}
});
$EV("o_charger","Alarm","0",function(){ const s0 = this;
{
s0.image_index = s0.myepicchargernumber;
if ($t(((s0.myepicchargernumber == 4)))) { s0.image_index = 0; }
if ($t(((s0.myepicchargernumber == 5)))) { s0.image_index = 1; }
}
});
$EV("o_charger","Collision","o_enemy",function(){ const s0 = this;
{
if ($t(((((((!($t($X.other.comingthrough))) && ($X.other.charmed == (-(1)))) && (!($t($X.other.boss)))) && ($X.other.teleporting <= 0)) && ($X.other.draggedAway <= 0))))) {
s0.firstblood = true;
$X.other.dontSplit = true;
$X.other.hp = 0;
s0.boop = 3;
}
}
});
$EV("o_charger","Collision","o_tile",function(){ const s0 = this;
{
if ($t((((!($t($X.other.dead))) && $t(s0.danger))))) {
$X.other.hp = 0;
$X.other.hittimer = 2;
}
}
});
$EV("o_charger","Create","0",function(){ const s0 = this;
{
s0.image_speed = 0.2;
(s0.alarm ??= [])[0] = 1;
s0.danger = false;
s0.firstblood = false;
s0.boop = 0;
s0.myepicchargernumber = 0;
if ($t(($F.check_item.call(s0,0,3)))) { s0.sprite_index = (316/*charger_charged*/); }
s0.charging = 0;
}
});
$EV("o_charger","Draw","0",function(){ const s0 = this;
{
if ($t(((($t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0)) && $t($F.check_item.call(s0,0,3))) && (!($t(s0.danger))))))) {
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),0,(s0.x - 22),(s0.y - 22),1,1,s0.image_angle,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),(1 + ((s0.charging / 2))),(s0.x - 22),(s0.y - 22),1,1,s0.image_angle,(65280),(s0.charging / 80));
$F.d3d_set_fog.call(s0,true,(16777215),0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,(s0.x + 1),(s0.y + 1),(s0.image_xscale + ((s0.boop * 0.25))),(s0.image_yscale - ((s0.boop * 0.066))),s0.image_angle,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,(s0.x + 1),(s0.y - 1),(s0.image_xscale + ((s0.boop * 0.25))),(s0.image_yscale - ((s0.boop * 0.066))),s0.image_angle,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,(s0.x - 1),(s0.y + 1),(s0.image_xscale + ((s0.boop * 0.25))),(s0.image_yscale - ((s0.boop * 0.066))),s0.image_angle,s0.image_blend,1);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,(s0.x - 1),(s0.y - 1),(s0.image_xscale + ((s0.boop * 0.25))),(s0.image_yscale - ((s0.boop * 0.066))),s0.image_angle,s0.image_blend,1);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,(s0.y - 6),0.8,0.8,0,s0.image_blend,0.33);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(s0.image_xscale + ((s0.boop * 0.25))),(s0.image_yscale - ((s0.boop * 0.066))),s0.image_angle,s0.image_blend,s0.image_alpha);
}
});
$EV("o_charger","Mouse","0",function(){ const s0 = this;
{
if ($t((($t($F.check_item.call(s0,0,3)) && (!($t(s0.danger))))))) {
if ($t(((s0.charging == 0)))) { $F.s_play.call(s0,(34/*s_charger_precharge*/),0.9,0.9); }
s0.charging += $F.gn.call(s0,1);
}
}
});
$EV("o_charger","Mouse","11",function(){ const s0 = this;
{
if ($t(($F.check_item.call(s0,0,3)))) {
if ($t(((s0.charging > 0)))) { $f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/)); }
s0.charging = 0;
}
}
});
$EV("o_charger","Mouse","7",function(){ const s0 = this;
{
if ($t(($F.check_item.call(s0,0,3)))) {
if ($t(((s0.charging > 0)))) { $f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/)); }
s0.charging = 0;
}
}
});
$EV("o_charger","Step","0",function(){ const s0 = this;
{
s0.image_speed = $F.gn.call(s0,0.04);
s0.depth = ($B.room_height - s0.y);
var baby = (-(4));
var checkdist = (-(1));
for (s0.ii = 0; (s0.ii < $f.instance_number.call(s0,(81/*o_enemy*/))); s0.ii += 1) {
var o = $f.instance_find.call(s0,(81/*o_enemy*/),s0.ii);
var d = $f.point_distance.call(s0,s0.x,s0.y,o.x,o.y);
if ($t(((o != s0.id)))) {
if ($t(((((((($t((((baby == (-(4))) || (d < checkdist)))) && $t($f.collision_rectangle.call(s0,s0.x,(s0.y - 6),(s0.x + 25),(s0.y + 6),o,false,true))) && (o.charmed == (-(1)))) && (o.teleporting <= 0)) && (o.draggedAway <= 0)) && (!($t(o.boss)))) && (!($t(o.comingthrough))))))) {
baby = o;
checkdist = d;
}
}
}
if ($t((($t((((baby != (-(4))) || (s0.charging >= 80)))) && (!($t(s0.danger))))))) {
s0.danger = true;
s0.hspeed = $F.gn.call(s0,1);
($oi(15).charger_alive ??= [])[s0.myepicchargernumber] = false;
$G.noChargersLost = false;
if ($t(((($G.challengeType == 0) && $t($f.file_exists.call(s0,$G.currentRunFile)))))) {
$F.json_open.call(s0,$G.currentRunFile);
$F.json_write.call(s0,("charger_alive" + $f.string.call(s0,s0.myepicchargernumber)),false);
$F.json_write.call(s0,"noChargersLost",false);
$F.json_close.call(s0);
}
$F.s_play.call(s0,(32/*s_charger_charge*/),0.8,1);
if ($t(((s0.charging > 0)))) { $F.s_play.call(s0,(33/*s_charger_charge2*/),0.8,1); }
}
if ($t((s0.danger))) {
s0.image_speed = $F.gn.call(s0,0.33);
if ($t((s0.firstblood))) {
if ($t((((s0.image_index >= 11) || (s0.image_index < 8))))) { s0.image_index = 8; }
if ($t((($f.irandom.call(s0,3) == 1)))) {
if ($t(((s0.boop < 1)))) { s0.boop = 1; }
if ($t(((s0.x > 180)))) { $F.instance_create.call(s0,s0.x,(s0.y + $f.random_range.call(s0,(-(6)),(-(4)))),(111/*blood*/)); }
}
} else { if ($t((((s0.image_index >= 7) || (s0.image_index < 4))))) {
s0.image_index = 4;
} }
s0.hspeed += $F.gn.call(s0,0.066);
} else { if ($t(((s0.image_index >= 3)))) {
s0.image_index = 0;
} }
if ($t(((s0.boop > 0)))) { s0.boop -= $F.gn.call(s0,0.1); }
if ($t(((s0.x > (($B.room_width + s0.sprite_width)))))) { $f.instance_destroy.call(s0); }
if ($t(($F.check_item.call(s0,0,3)))) { s0.sprite_index = (316/*charger_charged*/); } else { s0.sprite_index = (315/*charger*/); }
if ($t(((($G.bossLevel == "o_ragdoll") && (s0.x > 405))))) {
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.ex.sprite_index = (160/*blood_explosion*/);
$F.s_play.call(s0,(115/*s_fly_impact*/),0.8,1);
$f.instance_destroy.call(s0);
}
if ($t(((($G.bossLevel == "o_middle_horn") && (s0.x > 315))))) {
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.ex.sprite_index = (160/*blood_explosion*/);
$F.s_play.call(s0,(115/*s_fly_impact*/),0.8,1);
$f.instance_destroy.call(s0);
}
}
});
$EV("o_chubber","Collision","o_enemy",function(){ const s0 = this;
{
if ($t((((((($X.other.hp > 0) && $t($X.other.canbeseen)) && ($X.other.charmed == (-(1)))) && (!($t($X.other.fliesabovebabies)))) && ($X.other.hittedByChubber != s0.id))))) {
s0.boop = 2;
s0.hspeed = s0.image_xscale;
s0.timer = 30;
for (const s1 of $with(s0, ($X.other))) {
if ($t((s1.boss))) { $F.hit_enemy.call(s1,100,(143/*s_whale_chew*/),"hitFace"); } else { $F.hit_enemy.call(s1,200,(143/*s_whale_chew*/),"hitFace"); }
s1.hittedByChubber = s0.id;
}
}
}
});
$EV("o_chubber","Collision","o_tile",function(){ const s0 = this;
{
if ($t(((($X.other.hp > 0) && ($X.other.hittedByChubber != s0.id))))) {
s0.boop = 2;
s0.hspeed = s0.image_xscale;
s0.timer = 30;
for (const s1 of $with(s0, ($X.other))) {
$F.hit_tile.call(s1,200,$F.s_play.call(s1,(143/*s_whale_chew*/),1.2,1.4));
s1.hittedByChubber = s0.id;
s0.boop = 1;
}
}
}
});
$EV("o_chubber","Create","0",function(){ const s0 = this;
{
s0.boop = 0;
s0.timer = 0;
}
});
$EV("o_chubber","Draw","0",function(){ const s0 = this;
{
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(s0.image_xscale - ((s0.boop * 0.25))),(s0.image_yscale + ((s0.boop * 0.2))),s0.image_angle,s0.image_blend,s0.image_alpha);
}
});
$EV("o_chubber","Step","0",function(){ const s0 = this;
{
s0.image_speed = $F.gn.call(s0,0.25);
s0.hspeed += (((($F.gn.call(s0,(s0.image_xscale * 4)) - s0.hspeed)) * $F.gn.call(s0,0.05)));
s0.depth = (($B.room_height - s0.y) - 30);
if ($t(((s0.boop > 0)))) { s0.boop -= $F.gn.call(s0,0.15); }
if ($t(((s0.timer > 0)))) { s0.timer -= $F.gn.call(s0,1); }
}
});
$EV("o_console","Alarm","0",function(){ const s0 = this;
{
if ($t(((s0.cursor == "")))) { s0.cursor = "|"; } else { s0.cursor = ""; }
(s0.alarm ??= [])[0] = (60);
}
});
$EV("o_console","Create","0",function(){ const s0 = this;
{
s0.width = $f.camera_get_view_width.call(s0,$B.view_camera);
s0.height = $f.camera_get_view_height.call(s0,$B.view_camera);
if ($t((($f.instance_number.call(s0,s0.object_index) > 1)))) { $f.instance_destroy.call(s0); }
s0.history = [];
s0.historypos = 0;
s0.cursor = "|";
(s0.alarm ??= [])[0] = (60);
s0.laststr = "";
}
});
$EV("o_console","Draw","0",function(){ const s0 = this;
{
if ($t(($G.gridDebug))) {
for (const s1 of $with(s0, ((6/*o_spot_grid*/)))) {
if ($t(((!($t((($t(s1.highlight) || $t(s1.mouse_enter))))))))) {
s1.image_alpha = 0.5;
s1.image_blend = (65280);
$f.draw_self.call(s1);
} else {
s1.image_alpha = 1;
s1.image_blend = (255);
$f.draw_self.call(s1);
}
}
}
}
});
$EV("o_console","Draw","64",function(){ const s0 = this;
{
var halign = $f.draw_get_halign.call(s0);
var valign = $f.draw_get_valign.call(s0);
var w = $f.string_width.call(s0,"> ");
var yy = $f.round.call(s0,($f.display_get_gui_height.call(s0) / 2));
$f.draw_set_halign.call(s0,(0));
$f.draw_set_valign.call(s0,(0));
if ($t((($B.os_type == (5))))) { yy = $f.round.call(s0,(yy * 0.65)); }
if ($t(($G.consoleActive))) {
$f.draw_set_color.call(s0,(0));
$f.draw_set_alpha.call(s0,0.6);
$f.draw_rectangle.call(s0,0,0,$f.display_get_gui_width.call(s0),yy,0);
$f.draw_set_alpha.call(s0,1);
var _x = 14;
var _y = ((yy - $f.string_height.call(s0,"Aa")) - 2);
var len = $f.array_length.call(s0,$G.consoleHistory);
var i = (len - 1);
while ($t(((i >= 0)))) {
var str = $f.string.call(s0,$G.consoleHistory[i]);
var c = $G.consoleColor[i];
if ($t(((c == 16777214)))) { $F.text.call(s0,(((_x - w)) + 4),_y,("> " + str),c,1); } else { $F.text.call(s0,_x,_y,str,c,1); }
_y -= $f.string_height.call(s0,str);
(i--);
}
$f.draw_set_color.call(s0,(0));
$f.draw_set_alpha.call(s0,0.3);
$f.draw_rectangle.call(s0,0,yy,$f.display_get_gui_width.call(s0),(yy + $f.string_height.call(s0,("Aa" + $B.keyboard_string))),0);
$f.draw_set_alpha.call(s0,1);
$F.text.call(s0,(14 - $f.string_width.call(s0,"> ")),yy,(("> " + $B.keyboard_string) + s0.cursor),16777215,1);
}
$f.draw_set_color.call(s0,(16777215));
$f.draw_set_halign.call(s0,halign);
$f.draw_set_valign.call(s0,valign);
}
});
$EV("o_console","Step","0",function(){ const s0 = this;
{
if ($t((($G.boundCommand != "")))) {
if ($t(($f.mouse_check_button_pressed.call(s0,(1))))) { $F.handle_console_command.call(s0,$G.boundCommand); }
if ($t(($f.mouse_check_button_pressed.call(s0,(2))))) {
$G.boundCommand = "";
$F.print_color.call(s0,"Bind removed.");
}
}
if ($t(($G.infchargers))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((s1.x <= 256)))) {
s1.hp = 0;
s1.killedbyexplosion = 1;
}
}
}
if ($t(($G.debugKillAll))) {
for (const s1 of $with(s0, ((81/*o_enemy*/)))) { s1.hp = 0; }
}
if ($t(($f.keyboard_check_pressed.call(s0,192)))) {
$G.consoleActive = (!($t($G.consoleActive)));
$B.keyboard_string = "";
}
if ($t(((($t($f.keyboard_check_pressed.call(s0,(27))) || $t(((($B.os_type == (5)) && $t($f.keyboard_check_pressed.call(s0,(8))))))) || $t(((($B.keyboard_string == "") && $t($f.keyboard_check_pressed.call(s0,(13)))))))))) { $G.consoleActive = 0; }
if ($t(((!($t($G.consoleActive)))))) { return; }
if ($t(($f.array_length.call(s0,s0.history)))) {
if ($t(($f.keyboard_check_pressed.call(s0,(38))))) {
(s0.historypos--);
if ($t(((s0.historypos < 0)))) { s0.historypos = ($f.array_length.call(s0,s0.history) - 1); }
$B.keyboard_string = s0.history[s0.historypos];
} else { if ($t(($f.keyboard_check_pressed.call(s0,(40))))) {
(s0.historypos++);
if ($t(((s0.historypos >= $f.array_length.call(s0,s0.history))))) { s0.historypos = 0; }
$B.keyboard_string = s0.history[s0.historypos];
} }
}
if ($t((($t($f.keyboard_check.call(s0,(17))) && $t($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"V"))))))) { $B.keyboard_string += $f.clipboard_get_text.call(s0); }
if ($t((($t($f.keyboard_check_pressed.call(s0,(13))) && $t($f.string_length.call(s0,$B.keyboard_string)))))) {
if ($t(($F.handle_console_command.call(s0,$B.keyboard_string)))) { $F.print_color.call(s0,$B.keyboard_string,8421504); } else { $F.print_color.call(s0,$B.keyboard_string,16777214); }
if ($t(((s0.laststr != $B.keyboard_string)))) {
$f.array_push.call(s0,s0.history,$B.keyboard_string);
s0.laststr = $B.keyboard_string;
}
$B.keyboard_string = "";
s0.historypos = (-(1));
}
}
});
$EV("o_control","Alarm","1",function(){ const s0 = this;
{
$f.show_debug_message.call(s0,"Loading game state...");
$f.audio_stop_all.call(s0);
$f.show_debug_message.call(s0,("pre " + $G.bossLevel));
$f.show_debug_message.call(s0,("after" + $G.bossLevel));
$f.audio_pause_all.call(s0);
s0.gonnapause = 1;
s0.startalpha = 0;
}
});
$EV("o_control","CleanUp","0",function(){ const s0 = this;
{
if ($t(($f.surface_exists.call(s0,s0.pausesprite)))) { $f.surface_free.call(s0,s0.pausesprite); }
}
});
$EV("o_control","Create","0",function(){ const s0 = this;
{
s0.layered = 0;
s0.dangerlayer = 0;
s0.music1 = (-(1));
s0.music2 = (-(1));
$G.hearts = 50;
$G.money = 0;
$G.heartsMax = 9000;
$G.moneyMax = 9000;
s0.smoothhearts = 50;
s0.smoothmoney = 0;
s0.coinsevercollected = false;
s0.enemiesforthenextcoin = 0;
s0.hearttimer = 0;
$G.lastclickedcard = (-(1));
$G.lastclickedpill = (-(1));
s0.myitemsTier1 = $f.ds_list_create.call(s0);
s0.myitemsTier2 = $f.ds_list_create.call(s0);
s0.possibleitemsTier1 = $f.ds_list_create.call(s0);
s0.possibleitemsTier2 = $f.ds_list_create.call(s0);
for (s0.i = 0; (s0.i < $G.ingameItems1); s0.i += 1) {
if ($t((($oi(14).unlockedItem1[s0.i] == true)))) { $f.ds_list_add.call(s0,s0.possibleitemsTier1,s0.i); }
}
for (s0.i = 0; (s0.i < $G.ingameItems2); s0.i += 1) {
if ($t((($oi(14).unlockedItem2[s0.i] == true)))) { $f.ds_list_add.call(s0,s0.possibleitemsTier2,s0.i); }
}
$f.ds_list_shuffle.call(s0,s0.possibleitemsTier1);
$f.ds_list_shuffle.call(s0,s0.possibleitemsTier2);
$G.item_edensblessing = $F.load_data.call(s0,"edensblessing",0);
$G.babyInTheMysteryGift = 2;
$G.noMoreFuckingMeatOnBossLevels = 1;
s0.myitemsActive = $f.ds_list_create.call(s0);
s0.possibleitemsActive = $f.ds_list_create.call(s0);
for (s0.i = 1000; (s0.i < ((1000 + $G.ingameActives))); s0.i += 1) { $f.ds_list_add.call(s0,s0.possibleitemsActive,s0.i); }
$f.ds_list_shuffle.call(s0,s0.possibleitemsActive);
$G.currentActive = (-(1));
$G.friendBalled = (-(1));
$G.friendBalledSprite = (-(1));
$G.babyPacked = (-(1));
$G.babyPackedhp = (-(1));
$G.babyPackedSmart = (-(1));
$G.babyPackedShadowShield = (-(1));
$G.babyPackedExcited = (-(1));
$G.babyPackedStrong = (-(1));
$G.babyPackedExtinguished = (-(1));
$G.babyPackedShootType = (-(1));
$G.dropper = (-(1));
$G.chargerToken = 0;
$G.blackCandle = 0;
for (s0.i = 0; (s0.i < $G.ingamePills); s0.i += 1) { (s0.revealedpill ??= [])[s0.i] = false; }
s0.randompills = $f.ds_list_create.call(s0);
for (s0.i = 0; (s0.i < $G.ingamePills); s0.i += 1) { $f.ds_list_add.call(s0,s0.randompills,s0.i); }
$f.ds_list_shuffle.call(s0,s0.randompills);
s0.mypills = $f.ds_list_create.call(s0);
s0.pilldropped = 0;
s0.salvation = 0;
s0.possiblecurses = $f.ds_list_create.call(s0);
for (s0.i = 0; (s0.i < $G.ingameCurses); s0.i += 1) { $f.ds_list_add.call(s0,s0.possiblecurses,s0.i); }
$f.ds_list_shuffle.call(s0,s0.possiblecurses);
s0.mycurses = $f.ds_list_create.call(s0);
$G.maxbabies = 4;
$G.options = 3;
s0.mybabies = $f.ds_list_create.call(s0);
s0.availablebabies = $f.ds_list_create.call(s0);
s0.possiblebabies = $f.ds_list_create.call(s0);
$F.setup_basic_deck.call(s0);
for (s0.i = 2; (s0.i < 6); s0.i += 1) { $f.ds_list_add.call(s0,s0.availablebabies,s0.i); }
for (s0.i = 6; (s0.i < $G.ingameBabies); s0.i += 1) {
if ($t((((($oi(14).unlockedbaby[s0.i] == true) && (s0.i != 32)) && (s0.i != 38))))) { $f.ds_list_add.call(s0,s0.possiblebabies,s0.i); }
}
$f.ds_list_shuffle.call(s0,s0.possiblebabies);
for (s0.i = 0; (s0.i < 6); s0.i += 1) { (s0.charger_alive ??= [])[s0.i] = true; }
$G.noChads = true;
$G.noChargersLost = true;
$G.hiddenOptionsOnly = true;
$G.noMinecarts = true;
$G.noActives = true;
$G.noItems = true;
s0.babyUsedLast = [];
$G.noCoins = false;
$G.noHearts = false;
$G.noChargers = false;
$G.noChampions = false;
$G.noSpecialPoop = false;
$G.noSpots = false;
$G.noProps = false;
$G.noShovel = false;
$G.fastStart = false;
$G.onePerWave = false;
$G.disposableCards = false;
$G.fallingresource = "hearts";
$G.shapeFlip = 0;
$G.shapeFlipTimer = 0;
s0.gopTimer = 0;
s0.goPic = 0;
s0.goShift = 40;
s0.goShake = 0;
s0.goSlide = 0;
s0.goSlide2 = 0;
s0.goYeet = 0;
s0.goMusic = 0;
s0.gMessage = "";
$G.hardmode = 0;
$G.mouse_type = 0;
$G.mouse_card_id = (-(4));
$G.seed = $f.randomize.call(s0);
$G.level = 0;
$G.loop = 1;
$G.gameover = 0;
$G.bossLevel = "";
$G.mouse_dragging = 0;
$G.level_grid = $f.ds_grid_create.call(s0,$div((($B.room_width - 180)),45),$div((($B.room_height - 90)),45));
s0.image_speed = 0.1;
s0.press_angle = 0;
s0.winalpha = 0;
s0.smoothwave = 0;
$G.shake = 0;
s0.paused = false;
s0.gonnapause = false;
s0.soundspeedbutton = false;
s0.soundslowbutton = false;
s0.soundpausebutton = false;
s0.pitch = 1;
s0.checkingAchievement = false;
s0.pushingAction = 0;
s0.levelBorder = 630;
s0.pausesprite = (-(1));
s0.pausefade = 0.01;
$F.instance_create.call(s0,s0.x,s0.y,(16/*o_background*/));
$F.start_new_level.call(s0);
s0.nextcardx = 0;
s0.nextcardy = 0;
s0.nextpillx = 0;
s0.nextpilly = 0;
s0.patternupdate = 0;
s0.mousetypelast = 0;
$G.next_card_number = 0;
s0.last_card_id = (-(4));
s0.camoffset_x = 0;
s0.camoffset_y = 0;
}
});
$EV("o_control","Draw","0",function(){ const s0 = this;
{
if ($t((((((!($t($G.consoleActive))) && (!($t($G.gameendtimer)))) && (!($t($f.instance_exists.call(s0,(5/*o_networking*/)))))) && $t(((($t(((($t($F.__kbHit.call(s0,"pause")) || $t(($F.__kbWait()?0:$f.keyboard_check_pressed.call(s0,(8))))) || $t((((!($t(s0.paused))) && $t((($t((($t($f.os_is_paused.call(s0)) || (!($t($f.window_has_focus.call(s0))))))) && $t($G.autoPause)))))))))) && ($G.gameover == 0)) && (s0.startalpha == 0)))))))) {
if ($t((s0.paused))) {
$F.scr_game_unpause.call(s0);
$G.settings = false;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
} else {
s0.gonnapause = true;
}
}
if ($t((s0.paused))) {
if ($t(($f.surface_exists.call(s0,s0.pausesprite)))) {
$f.draw_surface.call(s0,s0.pausesprite,0,0);
s0.pausefade = $f.lerp.call(s0,s0.pausefade,0.75,0.4);
}
var txtAbove = $F.loc.call(s0,"gamePaused");
if ($t(($G.settings))) { txtAbove = $F.loc.call(s0,"gamePausedSettings"); }
if ($t(($oi(59).category == 7))) { txtAbove = ""; }
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,s0.pausefade);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) - 56),txtAbove,8421504,1);
if ($t(((!($t($f.instance_exists.call(s0,(59/*o_options*/)))))))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,0,0,(59/*o_options*/))))) {
s1.category_set((1));
s1.dispose_on_empty = true;
s1.depth = (s0.depth - 1);
}
}
return;
}
for (const s1 of $with(s0, ((16/*o_background*/)))) {
var _x = 350;
$F.scr_draw_outside_darkness.call(s1);
if ($t(((s1.timercards > 0)))) {
var draw_level_name = true;
$f.draw_sprite_ext.call(s1,(28/*ui_babies_catalogue*/),0,(((((_x - 100)) + 50)) - ((50 * s1.timercards))),($B.room_height / 2),1,1,0,(16777215),s1.timercards);
if ($t(((s1.scrollmode > 0)))) {
var scrollt = 0;
s1.scrlx = (((((_x - 108)) + 50)) - ((50 * s1.timercards)));
s1.scrly = (((((($B.room_height / 2)) - 53) - 118)) + 50);
if ($t(((((($G.cursorx > ((s1.scrlx - 13))) && ($G.cursorx < ((s1.scrlx + 13)))) && ($G.cursory > ((s1.scrly - 9)))) && ($G.cursory < ((s1.scrly + 9))))))) { scrollt = 1; }
$f.draw_sprite_ext.call(s1,(26/*ui_babies_scroll*/),(0 + scrollt),s1.scrlx,s1.scrly,1,1,0,(16777215),s1.timercards);
}
if ($t(((((5 + ((s1.scrollmode / 5)))) < $f.ceil.call(s1,($f.ds_list_size.call(s1,$oi(15).availablebabies) / 5)))))) {
var scrollt = 0;
s1.scrlx = (((((_x - 108)) + 50)) - ((50 * s1.timercards)));
s1.scrly = (((((($B.room_height / 2)) - 50)) + 125) + 50);
if ($t(((((($G.cursorx > ((s1.scrlx - 13))) && ($G.cursorx < ((s1.scrlx + 13)))) && ($G.cursory > ((s1.scrly - 9)))) && ($G.cursory < ((s1.scrly + 9))))))) { scrollt = 1; }
$f.draw_sprite_ext.call(s1,(26/*ui_babies_scroll*/),(2 + scrollt),s1.scrlx,s1.scrly,1,1,0,(16777215),s1.timercards);
}
if ($t(((s1.scrollmode2 > 0)))) {
var scrollt = 0;
s1.scrlx = ((((_x + 38) + 50)) - ((50 * s1.timercards)));
s1.scrly = (((((($B.room_height / 2)) - 53) - 118)) + 50);
if ($t(((((($G.cursorx > ((s1.scrlx - 13))) && ($G.cursorx < ((s1.scrlx + 13)))) && ($G.cursory > ((s1.scrly - 9)))) && ($G.cursory < ((s1.scrly + 9))))))) { scrollt = 1; }
$f.draw_sprite_ext.call(s1,(26/*ui_babies_scroll*/),(0 + scrollt),s1.scrlx,s1.scrly,1,1,0,(16777215),s1.timercards);
}
if ($t(((((5 + s1.scrollmode2)) < (($f.ds_list_size.call(s1,$oi(15).myitemsTier1) + $f.ds_list_size.call(s1,$oi(15).myitemsTier2))))))) {
var scrollt = 0;
s1.scrlx = ((((_x + 38) + 50)) - ((50 * s1.timercards)));
s1.scrly = (((((($B.room_height / 2)) - 50)) + 125) + 50);
if ($t(((((($G.cursorx > ((s1.scrlx - 13))) && ($G.cursorx < ((s1.scrlx + 13)))) && ($G.cursory > ((s1.scrly - 9)))) && ($G.cursory < ((s1.scrly + 9))))))) { scrollt = 1; }
$f.draw_sprite_ext.call(s1,(26/*ui_babies_scroll*/),(2 + scrollt),s1.scrlx,s1.scrly,1,1,0,(16777215),s1.timercards);
}
if ($t(((s1.scrollmodeactive > 0)))) {
var scrollt = 0;
s1.scrlx = ((((_x + 88) + 50)) - ((50 * s1.timercards)));
s1.scrly = (((((($B.room_height / 2)) - 53) - 118)) + 50);
if ($t(((((($G.cursorx > ((s1.scrlx - 13))) && ($G.cursorx < ((s1.scrlx + 13)))) && ($G.cursory > ((s1.scrly - 9)))) && ($G.cursory < ((s1.scrly + 9))))))) { scrollt = 1; }
$f.draw_sprite_ext.call(s1,(26/*ui_babies_scroll*/),(0 + scrollt),s1.scrlx,s1.scrly,1,1,0,(16777215),s1.timercards);
}
if ($t(((((5 + s1.scrollmodeactive)) < $f.ds_list_size.call(s1,$oi(15).myitemsActive))))) {
var scrollt = 0;
s1.scrlx = ((((_x + 88) + 50)) - ((50 * s1.timercards)));
s1.scrly = (((((($B.room_height / 2)) - 50)) + 125) + 50);
if ($t(((((($G.cursorx > ((s1.scrlx - 13))) && ($G.cursorx < ((s1.scrlx + 13)))) && ($G.cursory > ((s1.scrly - 9)))) && ($G.cursory < ((s1.scrly + 9))))))) { scrollt = 1; }
$f.draw_sprite_ext.call(s1,(26/*ui_babies_scroll*/),(2 + scrollt),s1.scrlx,s1.scrly,1,1,0,(16777215),s1.timercards);
}
var col = 0;
var row = 0;
s1.i = (0 + s1.scrollmode);
while ($t(((s1.i < $f.ds_list_size.call(s1,$oi(15).availablebabies))))) {
var babyType = $f.ds_list_find_value.call(s1,$oi(15).availablebabies,s1.i);
var xx = (((((((_x - 220)) + 50)) - ((50 * s1.timercards)))) + col);
var yy = (((((($B.room_height / 2)) - 160)) + row) + 50);
var chosenalpha = 1;
for (s1.j = 0; (s1.j < $f.ds_list_size.call(s1,$oi(15).mybabies)); s1.j += 1) {
if ($t((($f.ds_list_find_index.call(s1,$oi(15).mybabies,babyType) != (-(1)))))) { chosenalpha = 0.5; }
}
if ($t(((s1.i < ((25 + s1.scrollmode)))))) {
$f.draw_sprite_ext.call(s1,(1/*s_white*/),0,xx,yy,1,1,0,(0),s1.timercards);
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
$f.draw_sprite_ext.call(s1,(1/*s_white*/),0,xx,yy,1,1,0,(16777215),s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),$F.loc.call(s1,("cardName" + $f.string.call(s1,babyType))),16777215,s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),$F.loc.call(s1,("cardDescription" + $f.string.call(s1,babyType))),8421504,s1.timercards);
draw_level_name = false;
}
if ($t(((babyType == 999)))) {
$f.draw_sprite_ext.call(s1,(5/*ui_item_tier1*/),13,xx,yy,1,1,0,(16777215),(chosenalpha * s1.timercards));
if ($t(($F.check_item.call(s1,0,8)))) { $f.draw_sprite_ext.call(s1,(4/*ui_card_choose*/),($G.babyInTheMysteryGift - 1),xx,yy,1,1,0,(16777215),(0.66 * s1.timercards)); }
} else {
$f.draw_sprite_ext.call(s1,(4/*ui_card_choose*/),(babyType - 1),xx,yy,1,1,0,(16777215),(chosenalpha * s1.timercards));
var bPrice = $F.get_baby_data.call(s1,"price",babyType);
var bPrice2 = bPrice;
if ($t(($F.scr_check_greed_eye.call(s1,babyType)))) { bPrice2 = $f.clamp.call(s1,(bPrice - 25),0,bPrice); }
$F.draw_price.call(s1,xx,yy,bPrice2,($t(((bPrice2 != bPrice))) ? $f.make_colour_rgb.call(s1,218,30,3) : 16777215),s1.timercards,0);
}
}
col += 45;
if ($t(((col >= 225)))) {
col = 0;
row += 45;
}
s1.i += 1;
}
var items1 = $f.ds_list_size.call(s1,$oi(15).myitemsTier1);
var items2 = $f.ds_list_size.call(s1,$oi(15).myitemsTier2);
var row2 = 0;
s1.i = (0 + s1.scrollmode2);
while ($t(((s1.i < ((items1 + items2)))))) {
var xx = (((((_x + 50)) - ((50 * s1.timercards)))) + 17);
var yy = (((((($B.room_height / 2)) - 160)) + row2) + 50);
var v1 = $f.ds_list_find_value.call(s1,$oi(15).myitemsTier1,s1.i);
var v2 = $f.ds_list_find_value.call(s1,$oi(15).myitemsTier2,(s1.i - items1));
if ($t(((s1.i < ((5 + s1.scrollmode2)))))) {
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
if ($t((((s1.i == 19) && $t($G.is_mobile_val))))) { var txt2 = $F.loc.call(s1,"it1description19A"); }
$f.draw_sprite_ext.call(s1,(1/*s_white*/),0,xx,yy,1,1,0,(16777215),s1.timercards);
if ($t(((s1.i < items1)))) {
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),$F.loc.call(s1,("it1name" + $f.string.call(s1,v1))),16777215,s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),$F.loc.call(s1,("it1description" + (($t((((v1 == 19) && $t($G.is_mobile_val)))) ? "19A" : $f.string.call(s1,v1))))),8421504,s1.timercards);
} else {
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),$F.loc.call(s1,("it2name" + $f.string.call(s1,v2))),$f.make_colour_rgb.call(s1,216,47,47),s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),$F.loc.call(s1,("it2description" + $f.string.call(s1,v2))),8421504,s1.timercards);
}
draw_level_name = false;
}
if ($t(((s1.i < items1)))) { $f.draw_sprite_ext.call(s1,(5/*ui_item_tier1*/),v1,xx,yy,1,1,0,(16777215),s1.timercards); } else { $f.draw_sprite_ext.call(s1,(6/*ui_item_tier2*/),v2,xx,yy,1,1,0,(16777215),s1.timercards); }
}
row2 += 45;
s1.i += 1;
}
var itemsa = $f.ds_list_size.call(s1,$oi(15).myitemsActive);
row2 = 0;
s1.i = (0 + s1.scrollmodeactive);
while ($t(((s1.i < itemsa)))) {
var xx = ((((((_x + 67) + 50)) - ((50 * s1.timercards)))) + 22);
var yy = ((((((($B.room_height / 2)) - 160)) + row2) + 22) + 50);
if ($t(((s1.i < ((5 + s1.scrollmodeactive)))))) {
if ($t(((((($G.cursorx > ((xx - 22))) && ($G.cursorx < ((xx + 22)))) && ($G.cursory > ((yy - 22)))) && ($G.cursory < ((yy + 22))))))) {
$f.draw_sprite_ext.call(s1,(1/*s_white*/),0,(xx - 22),(yy - 22),1,1,0,(16777215),s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),$F.loc.call(s1,("itActiveName" + $f.string.call(s1,($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) - 1000)))),16777215,s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),$F.loc.call(s1,("itActiveDescription" + $f.string.call(s1,($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) - 1000)))),8421504,s1.timercards);
draw_level_name = false;
}
var spec, spectype;
if ($t(((($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) == 1012) && $t($F.check_item.call(s1,0,0)))))) {
spec = (12/*ui_card_alt*/);
spectype = 2;
} else {
spec = (7/*ui_item_active*/);
spectype = ($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) - 1000);
}
$f.draw_sprite_ext.call(s1,spec,spectype,xx,yy,1,1,0,(16777215),s1.timercards);
if ($t(((($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) == 1007) && ($G.friendBalled != (-(1))))))) { $F.draw_enemyCardFriendBall.call(s1,xx,yy,s1.timercards); }
if ($t(((($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) == 1009) && ($G.babyPacked != (-(1))))))) { $F.draw_babyPacked.call(s1,xx,yy,$G.babyPacked,1,s1.timercards); }
if ($t(((($f.ds_list_find_value.call(s1,$oi(15).myitemsActive,s1.i) == 1016) && ($G.dropper != (-(1))))))) { $F.draw_babyPacked.call(s1,xx,yy,$G.dropper,0,s1.timercards); }
if ($t(((($G.currentActive != (-(1))) && (s1.i == $f.ds_list_find_index.call(s1,$oi(15).myitemsActive,$G.currentActive)))))) { $f.draw_sprite_ext.call(s1,(9/*ui_item_active_chosen*/),$oi(15).image_index,(xx - 22),(yy - 22),1,1,0,(16777215),s1.timercards); }
}
row2 += 45;
s1.i += 1;
}
if ($t(((itemsa > 0)))) {
$f.draw_sprite_ext.call(s1,(3/*ui_card_empty*/),0,0,($B.room_height - ((45 * s1.timercards))),1,1,0,(16777215),s1.timercards);
if ($t((($G.currentActive != (-(1)))))) {
$f.draw_sprite_ext.call(s1,(2/*ui_card_back*/),0,0,($B.room_height - ((45 * s1.timercards))),1,1,0,(16777215),s1.timercards);
if ($t(((((($G.cursorx > 0) && ($G.cursorx < 45)) && ($G.cursory > (($B.room_height - 45)))) && ($G.cursory < $B.room_height))))) {
$f.draw_sprite_ext.call(s1,(2/*ui_card_back*/),2,0,($B.room_height - ((45 * s1.timercards))),1,1,0,(16777215),s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),$F.loc.call(s1,("itActiveName" + $f.string.call(s1,($G.currentActive - 1000)))),16777215,s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),$F.loc.call(s1,("itActiveDescription" + $f.string.call(s1,($G.currentActive - 1000)))),8421504,s1.timercards);
draw_level_name = false;
}
var spec, spectype;
if ($t(((($G.currentActive == 1012) && $t($F.check_item.call(s1,0,0)))))) {
spec = (12/*ui_card_alt*/);
spectype = 2;
} else {
spec = (7/*ui_item_active*/);
spectype = ($G.currentActive - 1000);
}
$f.draw_sprite_ext.call(s1,spec,spectype,22,((($B.room_height - ((45 * s1.timercards)))) + 22),1,1,0,(16777215),s1.timercards);
if ($t(((($G.currentActive == 1007) && ($G.friendBalled != (-(1))))))) { $F.draw_enemyCardFriendBall.call(s1,22,((($B.room_height - ((45 * s1.timercards)))) + 22),s1.timercards); }
if ($t(((($G.currentActive == 1009) && ($G.babyPacked != (-(1))))))) { $F.draw_babyPacked.call(s1,22,((($B.room_height - ((45 * s1.timercards)))) + 22),$G.babyPacked,1,s1.timercards); }
if ($t(((($G.currentActive == 1016) && ($G.dropper != (-(1))))))) { $F.draw_babyPacked.call(s1,22,((($B.room_height - ((45 * s1.timercards)))) + 22),$G.dropper,0,s1.timercards); }
}
}
if ($t((((((((($G.currentActive == (-(1))) && $t(draw_level_name)) && (!($t(s1.lookingforsomeone)))) && ($G.cursorx > 0)) && ($G.cursorx < 45)) && ($G.cursory > (($B.room_height - 45)))) && ($G.cursory < $B.room_height))))) {
$f.draw_set_halign.call(s1,(0));
$F.text.call(s1,50,($B.room_height - 22),$F.loc.call(s1,"chooseActive"),8421504,s1.timercards);
$f.draw_set_halign.call(s1,(1));
}
var pillers = $f.ds_list_size.call(s1,$oi(15).mypills);
for (s1.i = 0; (s1.i < pillers); s1.i += 1) {
var xx = ((((150 - ((50 * s1.timercards)))) + 12) + ((24 * s1.i)));
var yy = 281;
if ($t(((((($G.cursorx > ((xx + 12))) && ($G.cursorx < ((xx + 33)))) && ($G.cursory > ((yy + 12)))) && ($G.cursory < ((yy + 33))))))) {
var txt = "???";
if ($t(($oi(15).revealedpill[($f.abs.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mypills,s1.i)) - 1)]))) { txt = $F.loc.call(s1,("pillName" + $f.string.call(s1,($f.abs.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mypills,s1.i)) - 1)))); }
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),txt,16777215,s1.timercards);
draw_level_name = false;
}
$f.draw_sprite_ext.call(s1,(11/*ui_card_pills*/),$F.pill_skin.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mypills,s1.i)),xx,yy,1,1,0,(16777215),s1.timercards);
}
var curses = $f.ds_list_size.call(s1,$oi(15).mycurses);
for (s1.i = 0; (s1.i < curses); s1.i += 1) {
var xx = (((((366 - ((50 * s1.timercards)))) + 12)) - ((24 * s1.i)));
var yy = 281;
var clr = 16777215;
var tclr = $f.make_colour_rgb.call(s1,93,51,160);
var scal = 1;
var curse = $f.ds_list_find_value.call(s1,$oi(15).mycurses,s1.i);
if ($t(((((($G.cursorx > ((xx + 12))) && ($G.cursorx < ((xx + 33)))) && ($G.cursory > ((yy + 12)))) && ($G.cursory < ((yy + 33))))))) {
if ($t((($G.blackCandle > 0)))) {
$f.draw_sprite_ext.call(s1,(8/*ui_item_charger_token*/),1,(xx + 6),(yy - 25),0.8,0.8,0,(16777215),s1.timercards);
clr = 255;
tclr = $f.make_colour_rgb.call(s1,139,0,0);
scal = 0.966;
if ($t(((s1.soundmycurses[s1.i] == false)))) {
(s1.soundmycurses ??= [])[s1.i] = true;
$F.s_play.call(s1,(86/*s_tear_psychic*/),(1.05 + ((s1.i * 0.08))),(1.1 + ((s1.i * 0.08))));
}
if ($t((($t($f.mouse_check_button_pressed.call(s1,(1))) || $t($f.mouse_check_button_pressed.call(s1,(2))))))) {
$f.ds_list_delete.call(s1,$oi(15).mycurses,s1.i);
($G.blackCandle--);
var a = $F.instance_create.call(s1,(xx + 22),(yy + 40),(105/*explosion*/));
a.sprite_index = (184/*poof_baby*/);
a.image_blend = clr;
$F.s_play.call(s1,(178/*s_pill_good*/),0.6,0.8);
$F.s_play.call(s1,(205/*s_pickup_trophy2*/),1,1);
$G.shake = 6;
}
}
var txt = $F.loc.call(s1,("curseName" + $f.string.call(s1,curse)));
var txt2 = $F.loc.call(s1,("curseDescription" + $f.string.call(s1,curse)));
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),txt,tclr,s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),txt2,8421504,s1.timercards);
draw_level_name = false;
} else {
(s1.soundmycurses ??= [])[s1.i] = false;
}
if ($t((($G.shake < 6)))) { $f.draw_sprite_ext.call(s1,(19/*ui_card_curses*/),curse,xx,yy,scal,scal,0,clr,s1.timercards); }
}
for (s1.i = 0; (s1.i < $G.maxbabies); s1.i += 1) { $f.draw_sprite_ext.call(s1,(3/*ui_card_empty*/),0,((-(45)) + ((45 * s1.timercards))),((((($B.room_height / 2)) + ((s1.i * 45)))) - (($G.maxbabies * 22))),1,1,0,(16777215),s1.timercards); }
for (s1.i = 0; (s1.i < $f.ds_list_size.call(s1,$oi(15).mybabies)); s1.i += 1) {
var xx = ((-(45)) + ((45 * s1.timercards)));
var yy = ((((($B.room_height / 2)) + ((s1.i * 45)))) - (($G.maxbabies * 22)));
$f.draw_sprite_ext.call(s1,(2/*ui_card_back*/),0,xx,yy,1,1,0,(16777215),s1.timercards);
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
$f.draw_sprite_ext.call(s1,(2/*ui_card_back*/),2,xx,yy,1,1,0,(16777215),s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 146),$F.loc.call(s1,("cardName" + $f.string.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mybabies,s1.i)))),16777215,s1.timercards);
$F.text.call(s1,(_x - 7),((($B.room_height / 2)) + 160),$F.loc.call(s1,("cardDescription" + $f.string.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mybabies,s1.i)))),8421504,s1.timercards);
draw_level_name = false;
}
$f.draw_sprite_ext.call(s1,(4/*ui_card_choose*/),($f.ds_list_find_value.call(s1,$oi(15).mybabies,s1.i) - 1),xx,yy,1,1,0,(16777215),s1.timercards);
var bPrice = $F.get_baby_data.call(s1,"price",$f.ds_list_find_value.call(s1,$oi(15).mybabies,s1.i));
var bPrice2 = bPrice;
if ($t(($F.scr_check_greed_eye.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mybabies,s1.i))))) { bPrice2 = $f.clamp.call(s1,(bPrice - 25),0,bPrice); }
$F.draw_price.call(s1,xx,yy,bPrice2,16777215,s1.timercards,0);
}
if ($t((($f.ds_list_size.call(s1,$oi(15).mybabies) == $G.maxbabies)))) {
var startype = 0;
if ($t(((((($G.cursorx > 0) && ($G.cursorx < 81)) && ($G.cursory > 0)) && ($G.cursory < 62))))) { startype = 1; }
$f.draw_sprite_ext.call(s1,(27/*ui_start_button*/),startype,0,((-(62)) + ((s1.timercards * 62))),1,1,0,(16777215),s1.timercards);
}
if ($t((($t(draw_level_name) && (!($t(s1.lookingforsomeone))))))) {
var sName = ($F.loc.call(s1,("stageName" + $f.string.call(s1,$G.level))) + (($t((($G.loop > 1))) ? (((", " + $F.loc.call(s1,"loop")) + $f.string.call(s1,$G.loop))) : "")));
if ($t((($G.challengeType > 0)))) { sName = $F.loc.call(s1,("challenges" + $f.string.call(s1,$G.challengeType))); }
$f.draw_set_halign.call(s1,(2));
$F.text.call(s1,($B.room_width - 50),342,sName,16777215,s1.timercards);
$F.text.call(s1,($B.room_width - 10),342,($G.maxwaves / 10),16777215,s1.timercards);
$f.draw_set_halign.call(s1,(1));
$f.draw_sprite_ext.call(s1,(23/*ui_wave_skull*/),2,($B.room_width - 28),343,1,1,0,s1.image_blend,s1.timercards);
}
}
if ($t(((s1.alpha > 0)))) { $f.draw_sprite_ext.call(s1,(25/*ui_readysetcry*/),s1.readysetcry,($B.room_width / 2),($B.room_height / 2),s1.scale,s1.scale,0,(16777215),s1.alpha); }
}
if ($t((((!($t(s0.paused))) && (!($t(s0.gonnapause))))))) {
$f.draw_set_halign.call(s0,(0));
$f.draw_set_halign.call(s0,(1));
if ($t((s0.level_started))) { $F.scrDrawHeartHUD.call(s0); }
$F.scrDrawWaveHUD.call(s0);
if ($t(((((($t(s0.level_started) && (!($t(s0.level_finished)))) && (!($t(s0.paused)))) && ($G.challengeType != 1)) && ($G.gameover == 0))))) {
var startype = 0;
if ($t(((((($G.cursorx > (($B.room_width - 120))) && ($G.cursorx < (($B.room_width - 82)))) && ($G.cursory > 0)) && ($G.cursory < 38))))) {
if ($t(((s0.soundspeedbutton == 0)))) {
s0.soundspeedbutton = 1;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.winalpha = 1;
if ($t((($G.gSpeed <= 1)))) {
$G.gSpeed = 1.5;
$F.s_play.call(s0,(61/*s_speed_increase*/),1,1);
} else {
$G.gSpeed = 1;
$F.s_play.call(s0,(62/*s_speed_decrease*/),1,1);
}
}
startype = 1;
} else {
s0.soundspeedbutton = 0;
}
if ($t((((!($t($G.consoleActive))) && $t($F.__kbHit.call(s0,"speedup")))))) {
s0.winalpha = 1;
if ($t((($G.gSpeed <= 1)))) {
$G.gSpeed = 1.5;
$F.s_play.call(s0,(61/*s_speed_increase*/),1,1);
} else {
$G.gSpeed = 1;
$F.s_play.call(s0,(62/*s_speed_decrease*/),1,1);
}
}
$f.draw_sprite_ext.call(s0,(30/*ui_speed_button*/),(startype + ((2 * (($G.gSpeed > 1))))),($B.room_width - 78),0,1,1,0,(16777215),1);
}
if ($t((((((($t(s0.level_started) && (!($t(s0.level_finished)))) && (!($t(s0.paused)))) && $t($F.check_item.call(s0,0,21))) && ($G.challengeType != 1)) && ($G.gameover == 0))))) {
var startype = 0;
if ($t(((((($G.cursorx > (($B.room_width - 166))) && ($G.cursorx < (($B.room_width - 120)))) && ($G.cursory > 0)) && ($G.cursory < 38))))) {
if ($t(((s0.soundslowbutton == 0)))) {
s0.soundslowbutton = 1;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.winalpha = 1;
if ($t((($G.gSpeed >= 1)))) {
$G.gSpeed = 0.5;
$F.s_play.call(s0,(61/*s_speed_increase*/),0.66,0.66);
} else {
$G.gSpeed = 1;
$F.s_play.call(s0,(62/*s_speed_decrease*/),0.8,0.8);
}
}
startype = 1;
} else {
s0.soundslowbutton = 0;
}
if ($t(($F.__kbHit.call(s0,"slowdown")))) {
s0.winalpha = 1;
if ($t((($G.gSpeed >= 1)))) {
$G.gSpeed = 0.5;
$F.s_play.call(s0,(61/*s_speed_increase*/),0.66,0.66);
} else {
$G.gSpeed = 1;
$F.s_play.call(s0,(62/*s_speed_decrease*/),0.8,0.8);
}
}
$f.draw_sprite_ext.call(s0,(31/*ui_slow_button*/),(startype + ((2 * (($G.gSpeed < 1))))),($B.room_width - 118),0,1,1,0,(16777215),1);
}
if ($t((((($t((($t(s0.level_started) || $t((((!($t(s0.level_started))) && ($f.ds_list_size.call(s0,$oi(15).availablebabies) > $G.maxbabies))))))) && (!($t(s0.level_finished)))) && (!($t(s0.paused)))) && ($G.gameover == 0))))) {
var startype = 0;
if ($t(((((($G.cursorx > (($B.room_width - 81))) && ($G.cursorx < $B.room_width)) && ($G.cursory > 0)) && ($G.cursory < 40))))) {
if ($t(((s0.soundpausebutton == 0)))) {
s0.soundpausebutton = 1;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) { s0.gonnapause = true; }
startype = 1;
} else {
s0.soundpausebutton = 0;
}
$f.draw_sprite_ext.call(s0,(29/*ui_pause_button*/),startype,$B.room_width,0,1,1,0,(16777215),1);
}
}
if ($t(((((($G.challengeType == 6) && (!($t($G.is_mobile_val)))) && ($G.mouse_type >= 1)) && ($G.mouse_type < 1000))))) { $F.text.call(s0,($B.room_width / 2),($B.room_height - 55),$F.loc.call(s0,"shapeShifterRotate"),16777215,0.7); }
$F.scrDrawGameover.call(s0);
if ($t((((s0.winalpha > 0) && $t($G.flashingEffects))))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,16777215,(s0.winalpha * 0.66)); }
if ($t(((s0.startalpha > 0)))) {
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,s0.startalpha);
if ($t(((!($t($oi(14).dontShowLoadImage)))))) { $f.draw_sprite_ext.call(s0,(46/*ui_beforeGameStarts*/),$oi(14).loadPic,($B.room_width / 2),($B.room_height / 2),$oi(14).loadPicScale,$oi(14).loadPicScale,0,(16777215),s0.startalpha); }
} else {
$oi(14).dontShowLoadImage = 1;
}
if ($t((s0.gonnapause))) {
s0.paused = true;
$f.instance_deactivate_all.call(s0,true);
$f.instance_activate_object.call(s0,(14/*o_overgame*/));
$f.instance_activate_object.call(s0,(16/*o_background*/));
$f.instance_activate_object.call(s0,(5/*o_networking*/));
$f.instance_activate_object.call(s0,(1/*o_console*/));
$f.audio_pause_all.call(s0);
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
$G.mouse_type = 0;
s0.pausefade = 0;
s0.pausesprite = $f.surface_create.call(s0,$G.view_width_val,$G.view_height_val);
$f.surface_set_target.call(s0,s0.pausesprite);
$f.draw_clear.call(s0,(0));
$f.draw_surface_ext.call(s0,$B.application_surface,0,0,(1 / $G.scaling),(1 / $G.scaling),0,(16777215),1);
$f.gpu_set_blendmode.call(s0,(1));
$f.draw_set_color.call(s0,(0));
$f.draw_rectangle.call(s0,0,0,$G.view_width_val,$G.view_height_val,false);
$f.gpu_set_blendmode.call(s0,(0));
$f.draw_set_color.call(s0,(16777215));
$f.surface_reset_target.call(s0);
s0.gonnapause = false;
}
if ($t((($G.gameendtimer > 0)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,($G.gameendtimer / 30)); }
if ($t((($t($G.pillPreview) && $t($f.instance_exists.call(s0,(79/*o_pickup_pill*/))))))) {
var pointedpill = $f.instance_position.call(s0,$G.cursorx,$G.cursory,(79/*o_pickup_pill*/));
for (const s1 of $with(s0, ((79/*o_pickup_pill*/)))) {
var _t = ($f.abs.call(s1,s1.pill_type) - 1);
if ($t(((!($t($oi(15).revealedpill[_t])))))) { continue; }
var name = $F.loc.call(s1,("pillName" + $f.string.call(s1,_t)));
var a = ($t($G.is_mobile_val) ? 0.33 : 1);
if ($t((((pointedpill == s1.id) || $t($G.is_mobile_val))))) { $F.text.call(s1,(((s1.bbox_left + s1.bbox_right)) / 2),s1.bbox_top,name,16777215,(s1.appear * a)); }
}
}
;
}
});
$EV("o_control","Draw","64",function(){ const s0 = this;
{
if ($t(((!($t($G.gridDebug)))))) { return; }
var width = $f.ds_grid_width.call(s0,$G.level_grid);
var height = $f.ds_grid_height.call(s0,$G.level_grid);
var str = ($f.string.call(s0,[width,height]) + "\n");
for (var h = 0; (h < height); (h++)) {
for (var w = 0; (w < width); (w++)) { str += $f.string.call(s0,$f.ds_grid_get.call(s0,$G.level_grid,w,h)); }
str += "\n";
}
str += (("\n" + $f.string.call(s0,[$G.onePerWave,$G.hearts])));
$F.text.call(s0,120,48,str);
}
});
$EV("o_control","Mouse","53",function(){ const s0 = this;
{
if ($t(((($G.mouse_type == 0) || $t(((($G.mouse_type >= 1000) && (s0.press_angle == 0)))))))) { s0.press_angle = 10; }
}
});
$EV("o_control","Mouse","54",function(){ const s0 = this;
{
if ($t(($G.is_mobile_val))) { return; }
if ($t((($G.mouse_type > 0)))) {
if ($t((($G.mouse_type == 1)))) { $F.s_play.call(s0,(191/*s_shovel_place*/),0.8,0.8); } else { $F.s_play.call(s0,(188/*s_baby_fail*/),0.9,1); }
$G.mouse_type = 0;
} else { if ($t((($G.mouse_type <= (-(1)))))) {
$F.s_play.call(s0,(177/*s_pill_place*/),0.8,0.8);
$G.mouse_type = 0;
} }
}
});
$EV("o_control","Other","11",function(){ const s0 = this;
{
var bcrds = [];
var pcrds = [];
var cstep = 47;
var shovel = (-(4));
var hasactive = 0;
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t(((s1.type != 1)))) {
if ($t((((s1.type > 1) && $t((((s1.type < 1000) || (s1.type >= 10000)))))))) {
$f.array_push.call(s1,bcrds,s1.id);
s1.offset_type = $G.cardStyle;
if ($t(((s1.offset_type == 1)))) { s1.offset_flip = (-(0.5)); }
}
if ($t(((s1.type < 0)))) { $f.array_push.call(s1,pcrds,s1.id); }
}
}
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t(((s1.type != 1)))) {
if ($t((((s1.type > 1000) && (s1.type < 10000))))) {
$f.array_push.call(s1,pcrds,s1.id);
if ($t(((s1.type > 1000)))) { hasactive = 1; }
}
}
}
$f.array_sort.call(s0,bcrds,$bind(s0, function(arg0,arg1){ const s0 = this;
{
return (arg1.card_number - arg0.card_number);
}
}));
$f.array_sort.call(s0,pcrds,$bind(s0, function(arg0,arg1){ const s0 = this;
{
return (arg1.card_number - arg0.card_number);
}
}));
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t(((s1.type != 1)))) { continue; }
shovel = s1.id;
if ($t(((($G.cardStyle == 1) && (!($t($G.is_mobile_val))))))) { $f.array_insert.call(s1,bcrds,0,s1.id); } else { $f.array_push.call(s1,pcrds,s1.id); }
}
if ($t((($G.cardStyle == 1)))) {
cstep += 5;
var cnum = $f.array_length.call(s0,bcrds);
var _x = 64;
var _y = 0;
if ($t(($G.is_mobile_val))) {
_x = ((($G.view_width_val / 2)) - ((((cnum * cstep)) / 2)));
_y = 8;
} else { if ($t((($G.loop >= 2)))) {
_x = 150;
} }
var i = (cnum - 1);
while ($t(((i >= 0)))) {
var b = bcrds[i];
if ($t(((!($t(b)))))) {

} else {
b.x = _x;
b.y = _y;
if ($t(((b.type >= 1000)))) {
b.x += 22;
b.y += 22;
}
_x += cstep;
}
(i--);
}
s0.nextcardx = _x;
s0.nextcardy = _y;
} else {
var cnum = $f.array_length.call(s0,bcrds);
var _y = ((($G.view_height_val / 2)) - ((((cnum * cstep)) / 2)));
var _x = 0;
var i = (cnum - 1);
while ($t(((i >= 0)))) {
var b = bcrds[i];
if ($t(((!($t(b)))))) {

} else {
b.x = _x;
b.y = _y;
if ($t(((b.type >= 1000)))) {
b.x += 22;
b.y += 22;
}
_y += cstep;
}
(i--);
}
s0.nextcardx = _x;
s0.nextcardy = _y;
}
if ($t(((($G.cardStyle == 1) && $t($G.is_mobile_val))))) {
var cnum = $f.array_length.call(s0,pcrds);
cstep -= 5;
var _x = ((($G.view_width_val / 2)) - ((((cnum * cstep)) / 2)));
var _y = ($G.view_height_val - cstep);
var i = (cnum - 1);
while ($t(((i >= 0)))) {
var b = pcrds[i];
if ($t(((!($t(b)))))) {

} else {
b.x = _x;
b.y = _y;
if ($t(((b.type >= 1000)))) {
b.x += 22;
b.y += 22;
}
_x += cstep;
}
(i--);
}
s0.nextpillx = _x;
s0.nextpilly = _y;
} else {
var cnum = $f.array_length.call(s0,pcrds);
cstep -= 5;
var _x = 0;
var _y = ($G.view_height_val - cstep);
var i = (cnum - 1);
while ($t(((i >= 0)))) {
var b = pcrds[i];
if ($t(((!($t(b)))))) {

} else {
b.x = _x;
b.y = _y;
if ($t(((b.type >= 1000)))) {
b.x += 22;
b.y += 22;
}
_x += cstep;
if ($t((((b.type == 1) && (!($t(hasactive))))))) { _x += cstep; }
}
(i--);
}
s0.nextpillx = _x;
s0.nextpilly = _y;
}
}
});
$EV("o_control","Other","5",function(){ const s0 = this;
{
return;
}
});
$EV("o_control","Step","0",function(){ const s0 = this;
{
if ($t(((s0.press_angle > 0)))) { s0.press_angle -= 1; }
if ($t(((s0.startalpha > 0)))) { s0.startalpha -= 0.025; if (s0.startalpha < 0.000001) { s0.startalpha = 0; } }
if ($t(((s0.winalpha > 0)))) { s0.winalpha -= 0.05; }
if ($t((($G.shake > 0)))) {
var shake = $f.min.call(s0,($G.shake * 2),5);
$G.cam_x += $F.orandom.call(s0,shake);
$G.cam_y += $F.orandom.call(s0,shake);
($G.shake--);
}
$G.cam_x = $f.lerp.call(s0,$G.cam_x,s0.camoffset_x,0.25);
$G.cam_y = $f.lerp.call(s0,$G.cam_y,s0.camoffset_y,0.25);
s0.image_speed = $F.gn.call(s0,0.1);
if ($t(((s0.pushingAction > 0)))) { s0.pushingAction -= 0.05; }
if ($t((($f.collision_rectangle.call(s0,s0.x,s0.y,315,$B.room_height,(81/*o_enemy*/),false,true) != (-(4)))))) { s0.danger = true; } else { s0.danger = false; }
if ($t((($t(s0.danger) && (s0.dangerlayer < 1))))) { s0.dangerlayer += 0.0125; }
if ($t((((!($t(s0.danger))) && (s0.dangerlayer > 0))))) { s0.dangerlayer -= 0.0125; }
if ($t((($t(((((((((s0.totalwaves % 10)) == 0) || (((((s0.totalwaves - 1)) % 10)) == 0)) || (((((s0.totalwaves - 2)) % 10)) == 0)) || (((((s0.totalwaves - 3)) % 10)) == 0)) || (((((s0.totalwaves - 4)) % 10)) == 0)))) && (s0.totalwaves >= 10))))) { s0.layered += ((((1 - s0.layered)) * 0.025)); } else { s0.layered += ((((0 - s0.layered)) * 0.025)); }
if ($t(((($f.instance_number.call(s0,(83/*o_fly*/)) > 0) || ($f.instance_number.call(s0,(3/*o_william*/)) > 0))))) { s0.swarmlooplayer += ((((1 - s0.swarmlooplayer)) * 0.05)); } else { s0.swarmlooplayer += ((((0 - s0.swarmlooplayer)) * 0.05)); }
if ($t(($G.musicSpeed))) {
if ($t((($G.challengeType == 1)))) { s0.pitch += ((((1.3 - s0.pitch)) * 0.1)); } else { if ($t((($G.gSpeed > 1)))) { s0.pitch += ((((1.15 - s0.pitch)) * 0.1)); } else { if ($t((($G.gSpeed < 1)))) { s0.pitch += ((((0.8 - s0.pitch)) * 0.1)); } else { s0.pitch += ((((1 - s0.pitch)) * 0.1)); } } }
} else {
s0.pitch += ((((1 - s0.pitch)) * 0.1));
}
if ($t(((s0.music1 != (-(1)))))) {
$f.audio_sound_gain.call(s0,s0.music1,($G.volumeMusic * ((1 - s0.layered))),0);
$f.audio_sound_pitch.call(s0,s0.music1,s0.pitch);
}
if ($t(((s0.music2 != (-(1)))))) {
$f.audio_sound_gain.call(s0,s0.music2,($G.volumeMusic * s0.layered),0);
$f.audio_sound_pitch.call(s0,s0.music2,s0.pitch);
}
if ($t(((s0.swarmloop != (-(1)))))) { $f.audio_sound_gain.call(s0,s0.swarmloop,((($G.volumeSound / 200)) * s0.swarmlooplayer),0); }
$G.gSpeedSmooth += (((($G.gSpeed - $G.gSpeedSmooth)) * 0.05));
if ($t(((($G.gameover > 0) && (!($t(s0.paused))))))) { ($G.gameover++); }
if ($t(((($t(s0.level_started) && (!($t(s0.level_finished)))) && (!($t(s0.paused))))))) {
s0.hearttimer += $F.gn.call(s0,1);
if ($t((((($t((($t((((s0.hearttimer > 300) && ($G.fallingresource == "hearts")))) || $t(((((s0.hearttimer > 175) && ($G.fallingresource == "cards")) && ($f.instance_number.call(s0,(17/*o_spot*/)) >= 1))))))) && (!($t($G.noHearts)))) && ($G.gameover == 0)) && (!($t(s0.level_finished))))))) {
if ($t((($G.fallingresource == "cards")))) {
var a = $F.instance_create.call(s0,(200 + $f.random.call(s0,200)),(-(80)),(80/*o_pickup_card*/));
a.limit = (300 - $f.random.call(s0,240));
if ($t((($f.instance_number.call(s0,(23/*o_baby*/)) < 3)))) { s0.hearttimer = (0 - (($G.hardmode * 60))); } else { s0.hearttimer = ((-(120)) - $f.random.call(s0,120)); }
}
if ($t((($G.fallingresource == "hearts")))) {
var a = $F.instance_create.call(s0,(200 + $f.random.call(s0,400)),(-(60)),(77/*o_pickup_heart*/));
a.limit = (300 - $f.random.call(s0,240));
if ($t((($G.challengeType == 1)))) { s0.hearttimer = ((-(25)) - $f.random.call(s0,75)); } else { if ($t((($G.challengeType == 5)))) { s0.hearttimer = ((-(80)) - $f.random.call(s0,160)); } else { s0.hearttimer = ((-(100)) - $f.random.call(s0,200)); } }
}
}
if ($t((($G.bossLevel == "")))) {
if ($t((((s0.totalwaves < 3) && (!($t($G.fastStart))))))) {
s0.wavetimer += $F.gn.call(s0,0.5);
if ($t((((s0.totalwaves > 1) && ($f.instance_number.call(s0,(81/*o_enemy*/)) < 1))))) { s0.wavetimer += $F.gn.call(s0,0.5); }
} else {
s0.wavetimer += $F.gn.call(s0,1);
if ($t((((s0.totalwaves > 1) && ($f.instance_number.call(s0,(81/*o_enemy*/)) < 3))))) { s0.wavetimer += $F.gn.call(s0,1); }
}
if ($t(((($G.loop > 1) && (s0.totalwaves > 1))))) {
var t = ($f.power.call(s0,0.1,(-((($G.loop / (($G.loop + 15))))))) - 1);
s0.wavetimer += $F.gn.call(s0,t);
}
if ($t(((((s0.wavetimer > 550) && (!($t($G.gameover)))) && (s0.totalwaves < $G.maxwaves))))) {
s0.totalwaves += 1;
if ($t(((!($t(((s0.totalwaves % 10)))))))) {
$F.s_play.call(s0,(198/*s_horde*/),1,1);
for (const s1 of $with(s0, ($F.instance_create.call(s0,s0.x,s0.y,(113/*o_message*/))))) {
s1.image_index = 0;
if ($t((($oi(15).totalwaves >= $G.maxwaves)))) { s1.final = true; }
}
s0.pilldropped = 0;
} else {
$F.s_play.call(s0,$f.choose.call(s0,(112/*s_groan_1*/),(113/*s_groan_2*/),(114/*s_groan_3*/)),0.7,1.1);
}
$F.spawn_waves.call(s0);
if ($t(((s0.totalwaves < 20)))) { s0.wavetimer = (((-(200)) + ((15 * s0.totalwaves))) + $f.irandom.call(s0,33)); } else { s0.wavetimer = (100 + $f.irandom.call(s0,33)); }
}
}
}
if ($t((((((!($t(s0.level_finished))) && (s0.totalwaves == $G.maxwaves)) && (!($t(s0.paused)))) && ($G.gameover == 0))))) {
if ($t((((($F.charmed_enemies.call(s0,(-(1)),0) <= 0) && ($F.evil_tiles.call(s0) <= 0)) && (!($t($f.instance_exists.call(s0,(22/*wave_spawner*/))))))))) {
if ($t((($G.challengeType == 1)))) { $F.checkAchievement.call(s0,35,true,true); }
if ($t((($G.challengeType == 2)))) { $F.checkAchievement.call(s0,29,true,true); }
if ($t((($G.challengeType == 3)))) { $F.checkAchievement.call(s0,36,true,true); }
if ($t((($G.challengeType == 4)))) { $F.checkAchievement.call(s0,40,true,true); }
if ($t((($G.challengeType == 5)))) { $F.checkAchievement.call(s0,41,true,true); }
if ($t((($G.challengeType == 6)))) { $F.checkAchievement.call(s0,42,true,true); }
if ($t((($G.gameMode == 2)))) { $F.save_data.call(s0,"hardmode_complete",true); }
s0.level_finished = true;
s0.winalpha = 1;
for (const s1 of $with(s0, ((77/*o_pickup_heart*/)))) { s1.toBrazil = true; }
for (const s1 of $with(s0, ((78/*o_pickup_penny*/)))) { s1.toBrazil = true; }
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.6,0.9);
var possibleitemsActive = $oi(15).possibleitemsActive;
var thirdOption = $F.check_item.call(s0,0,(22));
var anyMoreItems = ($f.ds_list_size.call(s0,possibleitemsActive) > ((2 + thirdOption)));
if ($t((((($G.bossLevel != "") && ($G.challengeType == 0)) && $t(anyMoreItems))))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,355,180,(104/*o_reward*/))))) {
s1.direction = $f.random_range.call(s1,100,110);
s1.speed = 1;
s1.activeItem = $f.ds_list_find_value.call(s1,possibleitemsActive,0);
}
for (const s1 of $with(s0, ($F.instance_create.call(s0,455,180,(104/*o_reward*/))))) {
s1.direction = $f.random_range.call(s1,70,80);
s1.speed = 1;
s1.activeItem = $f.ds_list_find_value.call(s1,possibleitemsActive,1);
}
if ($t((thirdOption))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,405,180,(104/*o_reward*/))))) {
s1.direction = $f.random_range.call(s1,80,100);
s1.speed = 1;
s1.activeItem = $f.ds_list_find_value.call(s1,possibleitemsActive,2);
}
}
for (let $r1 = 0, $r1n = ((2 + thirdOption)); $r1 < $r1n; $r1++) { $f.ds_list_delete.call(s0,possibleitemsActive,0); }
} else {
for (const s1 of $with(s0, ($F.instance_create.call(s0,405,180,(104/*o_reward*/))))) {
s1.direction = $f.random_range.call(s1,80,100);
s1.speed = 1;
}
}
}
}
for (var i = 0; (i < (($G.maxwaves / 10))); i += 1) {
if ($t((((s0.totalwaves >= ((((i + 1)) * 10))) && (s0.milestone[i] < 6))))) { (s0.milestone ??= [])[i] += 0.5; }
}
if ($t((($G.challengeType == 6)))) {
var shift = ($t($f.instance_exists.call(s0,(115/*o_shapeshifter_control*/))) && $t($oi(115).clicked));
if ($t(((shift == 0)))) { shift = ($f.mouse_wheel_down.call(s0) - $f.mouse_wheel_up.call(s0)); }
if ($t(((shift == 0)))) { shift = ($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"E")) - $f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"Q"))); }
if ($t((((((shift != 0) && ($G.mouse_type > 1)) && ($G.mouse_type < 1000)) && ($G.shapeFlipTimer == 0))))) {
var shape = $G.shapeFlip;
if ($t(((($G.mouse_type == 2) || ($G.mouse_type == 5))))) {
shape += shift;
if ($t(((shape > 3)))) { shape = 0; }
if ($t(((shape < 0)))) { shape = 3; }
}
if ($t((($G.mouse_type == 4)))) { shape = (!($t(shape))); }
$F.s_play.call(s0,(201/*s_switch*/),0.9,1);
$G.shapeFlipTimer = 6;
$G.shapeFlip = shape;
}
if ($t((($t($f.instance_exists.call(s0,(18/*o_card*/))) && (!($t($f.instance_exists.call(s0,(115/*o_shapeshifter_control*/))))))))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,($G.view_width_val + 12),($G.view_height_val - 72),(115/*o_shapeshifter_control*/))))) { s1.popy = 16; }
}
if ($t((($G.shapeFlipTimer > 0)))) { ($G.shapeFlipTimer--); }
}
s0.smoothwave += ((((((s0.totalwaves / 10)) - s0.smoothwave)) * 0.1));
s0.smoothhearts += (((($G.hearts - s0.smoothhearts)) * 0.1));
s0.smoothmoney += (((($G.money - s0.smoothmoney)) * 0.1));
if ($t(((($t(s0.level_started) && (!($t(s0.paused)))) && ($G.gameover == 0))))) {
$F.checkAchievement.call(s0,21,($G.brokenSorbet >= 30),false);
$F.checkAchievement.call(s0,46,($f.ds_list_size.call(s0,$oi(15).mycurses) >= 3),false);
if ($t(((((s0.totalwaves == $G.maxwaves) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 0)) && ($F.evil_tiles.call(s0) <= 0))))) {
var redBabies = 0;
s0.babyUsedLast = [];
for (var jj = 0; (jj < $f.ds_list_size.call(s0,s0.mybabies)); jj += 1) {
var bby = $f.ds_list_find_value.call(s0,s0.mybabies,jj);
switch ((bby)) {
case 3: {

}
case 4: {

}
case 6: {

}
case 20: {

}
case 23: {

}
case 33: {

}
case 45: {
(redBabies++);
break;
}
default: {
break;
}
}
if ($t((((bby >= 2) && (bby < 1000))))) { $f.array_push.call(s0,s0.babyUsedLast,bby); }
}
$F.checkAchievement.call(s0,27,(redBabies >= $G.maxbabies),false);
$F.checkAchievement.call(s0,33,(($G.level == 12) && $t($G.noChads)),false);
$F.checkAchievement.call(s0,34,(($G.level == 12) && $t($G.noChargersLost)),false);
$F.checkAchievement.call(s0,37,(($G.level == 12) && $t($G.hiddenOptionsOnly)),false);
$F.checkAchievement.call(s0,1017,(($G.level == 12) && $t($G.noActives)),false);
$F.checkAchievement.call(s0,10008,(($G.level == 12) && $t($G.noItems)),false);
}
}
var _cardid = $f.instance_find.call(s0,(18/*o_card*/),$f.instance_number.call(s0,(18/*o_card*/)));
if ($t(((_cardid != s0.last_card_id)))) {
s0.last_card_id = _cardid;
$f.event_user.call(s0,1);
}
if ($t(($G.is_mobile_val))) {
var any = 0;
for (var i = 0; (i <= 4); (i++)) {
if ($t(((!($t(any)))))) {
if ($t(($f.device_mouse_check_button_released.call(s0,i,(1))))) {
var mx = $f.device_mouse_x.call(s0,i);
var my = $f.device_mouse_y.call(s0,i);
if ($t(((my < 10)))) {

} else {
for (const s1 of $with(s0, ($f.instance_nearest.call(s0,(mx - 22),(my - 22),(17/*o_spot*/))))) {
if ($t(($f.point_in_rectangle.call(s1,(mx - 22),(my - 22),(s1.x - 22),(s1.y - 22),(s1.x + 23),(s1.y + 23))))) {
$f.event_user.call(s1,1);
any = true;
} else {
var a = false;
for (const s2 of $with(s1, ((18/*o_card*/)))) {
if ($t(($f.position_meeting.call(s2,mx,my,(18/*o_card*/))))) { a = true; }
}
if ($t(((!($t(a)))))) {
$G.mouse_card_id = (-(4));
$G.mouse_type = 0;
}
}
}
}
}
}
}
if ($t(($f.mouse_check_button_pressed.call(s0,(1))))) { $G.mouse_dragging = true; }
if ($t(($f.mouse_check_button_released.call(s0,(1))))) { $G.mouse_dragging = false; }
}
if ($t((($G.mouse_type != s0.mousetypelast)))) {
s0.mousetypelast = $G.mouse_type;
s0.patternupdate = 0;
if ($t((($G.mouse_type == 0)))) { $G.mouse_card_id = (-(4)); }
}
if ($t((($G.challengeType != 6)))) { $F.scr_grid_highlighting.call(s0); }
if ($t(($f.keyboard_check_pressed.call(s0,$f.ord.call(s0,"P"))))) { $f.surface_save.call(s0,$B.application_surface,"aaa.png"); }
;
}
});
$EV("o_curse_popup","Create","0",function(){ const s0 = this;
{
s0.type = 0;
s0.time = 60;
s0.shake = 10;
}
});
$EV("o_curse_popup","Draw","0",function(){ const s0 = this;
{
var xx = s0.x;
var yy = (((s0.y + ((s0.time * 0.33)))) - 22);
var alpha = $f.min.call(s0,1,(s0.time / 30));
if ($t((s0.shake))) { xx += $F.orandom.call(s0,2); }
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.type,(xx - 22),(yy - 45),1,1,0,(16777215),alpha);
var txt = $F.loc.call(s0,("curseName" + $f.string.call(s0,s0.type)));
var txt2 = $F.loc.call(s0,("curseDescription" + $f.string.call(s0,s0.type)));
$f.draw_set_halign.call(s0,(1));
$f.draw_set_valign.call(s0,(1));
$F.text.call(s0,xx,yy,txt,13589899,alpha);
$F.text.call(s0,xx,(yy + $f.string_height.call(s0,"Aa")),txt2,8421504,alpha);
}
});
$EV("o_curse_popup","Step","0",function(){ const s0 = this;
{
s0.time -= 0.5;
if ($t((s0.shake))) { s0.shake = $f.lerp.call(s0,s0.shake,0,0.1); }
}
});
$EV("o_enemy","Alarm","11",function(){ const s0 = this;
{
if ($t((s0.boss))) {
s0.immunedToGases = true;
s0.canBeChampion = false;
s0.toughtopush = true;
s0.toughtokill = true;
s0.canbepushed = false;
}
if ($t(($G.noChampions))) { s0.canBeChampion = false; }
if ($t((($G.bossLevel == "")))) {
if ($t((((((($t(s0.canBeChampion) && ($oi(15).totalwaves > 10)) && (s0.greed > 0)) && ((!($t($oi(15).pilldropped))) < $f.ceil.call(s0,($oi(15).totalwaves / 10)))) && ($f.irandom.call(s0,((22 - $f.ceil.call(s0,($oi(15).totalwaves / 10))) - (($F.check_item.call(s0,0,10) * 5)))) == 1)) && (s0.charmed == (-(1))))))) {
s0.ifoundpills = true;
s0.canBeChampion = false;
s0.maxhp *= 1.5;
s0.hp *= 1.5;
$oi(15).pilldropped += 1;
}
if ($t(((((($t(s0.canBeChampion) && ($oi(15).totalwaves > 10)) && (s0.greed > 0)) && ($f.irandom.call(s0,((44 - $f.ceil.call(s0,($oi(15).totalwaves / 10))) - (($F.check_item.call(s0,0,10) * 10)))) == 1)) && (s0.charmed == (-(1))))))) {
s0.ifoundhearts = true;
s0.canBeChampion = false;
s0.maxhp *= 2;
s0.hp *= 2;
}
if ($t(((((($t(s0.canBeChampion) && ($oi(15).totalwaves > 10)) && (s0.greed > 0)) && ($f.irandom.call(s0,((66 - $f.ceil.call(s0,($oi(15).totalwaves / 10))) - (($F.check_item.call(s0,0,10) * 15)))) == 1)) && (s0.charmed == (-(1))))))) {
s0.ifoundmoney = true;
s0.canBeChampion = false;
s0.maxhp *= 3;
s0.hp *= 3;
}
if ($t((((((($t(s0.canBeChampion) && ($oi(15).totalwaves > 10)) && (s0.greed > 0)) && $t($G.hardmode)) && ($f.irandom.call(s0,((55 - $f.ceil.call(s0,($oi(15).totalwaves / 10))) - (($F.check_item.call(s0,0,10) * 15)))) == 1)) && (s0.charmed == (-(1))))))) {
s0.ifoundclones = true;
s0.canBeChampion = false;
}
if ($t((((((($t(s0.canBeChampion) && ($oi(15).totalwaves > 10)) && (s0.greed > 0)) && $t((($t($G.hardmode) || ($f.irandom.call(s0,$G.level) > 4))))) && ($f.irandom.call(s0,((55 - $f.ceil.call(s0,($oi(15).totalwaves / 10))) - (($F.check_item.call(s0,0,10) * 15)))) == 1)) && (s0.charmed == (-(1))))))) {
s0.ifoundspeed = true;
s0.canBeChampion = false;
}
}
}
});
$EV("o_enemy","Collision","o_teleport",function(){ const s0 = this;
{
var telID = $X.other.id;
if ($t((((((((!($t(s0.boss))) && (!($t(s0.flying)))) && (s0.teleporting == 0)) && (s0.draggedAway <= 0)) && (s0.pushed == 0)) && (s0.object_index != (99/*o_moms_hand*/)))))) {
if ($t(((telID != s0.lastTeleporter)))) {
for (const s1 of $with(s0, ((75/*o_teleport*/)))) {
if ($t((((s1.id != telID) && (s1.image_blend == telID.image_blend))))) { s0.lastTeleporter = s1.id; }
}
if ($t(((s0.lastTeleporter != (-(1)))))) {
for (const s1 of $with(s0, ($X.other))) { s1.teleporting = 60; }
for (const s1 of $with(s0, (s0.lastTeleporter))) { s1.teleporting = 60; }
$F.s_play.call(s0,(53/*s_warp*/),0.9,1.1);
s0.teleporting = 60;
s0.teleportColor = s0.lastTeleporter.image_blend;
}
}
}
}
});
$EV("o_enemy","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_enemy","Create_0");
(s0.alarm ??= [])[11] = 2;
if ($t((($G.challengeType == 3)))) { s0.image_alpha = 0; }
s0.actualY = $f.floor.call(s0,(s0.y / 45));
s0.outOfTouch = 0;
if ($t(((s0.x < (($B.room_width - 10)))))) {
s0.outOfTouch = 1;
if ($t(((s0.x > 640)))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
}
}
}
});
$EV("o_enemy","Destroy","0",function(){ const s0 = this;
{
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((s1.target == s0.id)))) { s1.target = (-(4)); }
}
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t(((s1.target == s0.id)))) { s1.target = (-(4)); }
}
if ($t((((!($t(s0.killedbyexplosion))) && $t(s0.ifoundclones))))) {
$F.s_play.call(s0,(131/*s_clone_split*/),0.85,1.05);
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),s0.object_index);
s0.fl.pushed = 1;
s0.fl.pusheddir = 90;
s0.fl.canBeChampion = false;
s0.fl.sprite_index = s0.sprite_index;
s0.fl.charmed = s0.charmed;
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),s0.object_index);
s0.fl.pushed = 1;
s0.fl.pusheddir = 270;
s0.fl.canBeChampion = false;
s0.fl.sprite_index = s0.sprite_index;
s0.fl.charmed = s0.charmed;
}
if ($t((((!($t(s0.killedbyexplosion))) && $t(s0.spawnImpOnDeath))))) {
var nearSpot = (-(4));
nearSpot = $f.instance_place.call(s0,s0.x,s0.y,(17/*o_spot*/));
if ($t(((nearSpot != (-(4)))))) {
for (const s1 of $with(s0, (nearSpot))) {
$F.place_baby.call(s1,22,40,38,false,true);
s1.a = $F.instance_create.call(s1,(s1.x + 22),(s1.y + 33),(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s1,(12/*s_baby_summon*/),0.9,1.05);
$f.instance_destroy.call(s1);
}
}
}
}
});
$EV("o_enemy","Draw","0",function(){ const s0 = this;
{
if ($t(((($t($F.check_item.call(s0,0,9)) && (s0.charmed == (-(1)))) && $t(s0.draw_evil_eye))))) { $f.draw_sprite_ext.call(s0,(203/*evil_eye*/),0,($B.room_width - 32),(s0.y - 15),s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.eye_smooth); }
if ($t((s0.draw_shadow))) { $f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.y,(0.66 * s0.shadowscale),(0.66 * s0.shadowscale),0,s0.image_blend,(0.33 * s0.image_alpha)); }
if ($t((s0.ifoundspeed))) {
var sprite = s0.sprite_index;
var blend = s0.image_blend;
if ($t(((s0.charmed == 1)))) {
sprite = s0.drawLayer;
blend = $f.make_colour_rgb.call(s0,255,124,216);
}
if ($t(((s0.webbed > 0)))) {
sprite = s0.drawLayer;
blend = 16777215;
}
if ($t(((s0.frozen > 0)))) {
sprite = s0.drawLayer;
blend = $f.make_colour_rgb.call(s0,132,190,250);
}
if ($t(((s0.poisoned > 0)))) {
sprite = s0.drawLayer;
blend = $f.make_colour_rgb.call(s0,0,147,55);
}
if ($t(((s0.hittimer > 0)))) {
sprite = s0.drawLayer;
blend = $f.make_color_rgb.call(s0,200,0,0);
}
for (s0.n = 1; (s0.n < 4); (s0.n++)) {
var speedX = $f.lengthdir_x.call(s0,(((-(s0.n)) * s0.smoothSpeed) * 7),s0.direction);
var speedY = $f.lengthdir_y.call(s0,(((-(s0.n)) * s0.smoothSpeed) * 7),s0.direction);
$f.draw_sprite_ext.call(s0,sprite,s0.image_index,(s0.x + speedX),(s0.y + speedY),((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,blend,((s0.image_alpha * ((1 - ((s0.n * 0.25))))) * 0.66));
}
}
s0.smoothSpeed += ((((s0.speed - s0.smoothSpeed)) * 0.1));
if ($t(((s0.teleporting > 0)))) {
$f.draw_sprite_ext.call(s0,(125/*s_baby_strong*/),$oi(15).image_index,s0.x,s0.y,0.75,0.75,0,s0.teleportColor,(s0.teleporting / 30));
$f.draw_sprite_ext.call(s0,(126/*s_baby_strong_ray*/),$oi(15).image_index,s0.x,s0.y,(1.5 - ((((0.75 * s0.teleporting)) / 60))),5,0,s0.teleportColor,(s0.teleporting / 30));
}
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,s0.image_alpha);
if ($t((((s0.huetimer == 0) && (s0.hue < 2))))) { s0.hue += 0.05; } else { s0.huetimer = 1; }
if ($t((((s0.huetimer == 1) && (s0.hue > (-(2))))))) { s0.hue -= 0.05; } else { s0.huetimer = 0; }
var champcolor = $f.make_colour_rgb.call(s0,61,(165 + ((s0.hue * 15))),64);
if ($t((s0.ifoundhearts))) { champcolor = $f.make_colour_rgb.call(s0,(196 + ((s0.hue * 15))),51,51); }
if ($t((s0.ifoundmoney))) { champcolor = $f.make_colour_rgb.call(s0,250,(200 + ((s0.hue * 15))),51); }
if ($t((s0.ifoundclones))) { champcolor = $f.make_colour_rgb.call(s0,(120 + ((s0.hue * 20))),51,(196 + ((s0.hue * 15)))); }
if ($t((((($t(s0.ifoundpills) || $t(s0.ifoundhearts)) || $t(s0.ifoundmoney)) || $t(s0.ifoundclones))))) { $f.draw_sprite_ext.call(s0,s0.drawLayer,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,champcolor,(((0.8 - ((s0.hue * 0.1)))) * s0.image_alpha)); }
if ($t((((s0.charmed == 1) && (!($t(s0.immunedToGases))))))) { $f.draw_sprite_ext.call(s0,s0.drawLayer,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,$f.make_colour_rgb.call(s0,255,124,216),s0.image_alpha); }
if ($t((((s0.webbed > 0) && (!($t(s0.immunedToWebs))))))) { $f.draw_sprite_ext.call(s0,s0.drawLayer,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,(16777215),((s0.webbed * 0.3) * s0.image_alpha)); }
if ($t((((s0.frozen > 0) && (!($t(s0.immunedToFrozen))))))) { $f.draw_sprite_ext.call(s0,s0.drawLayer,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,$f.make_colour_rgb.call(s0,132,190,250),(s0.frozen * s0.image_alpha)); }
if ($t((((s0.poisoned > 0) && (!($t(s0.immunedToGases))))))) {
$f.draw_sprite_ext.call(s0,s0.drawLayer,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,$f.make_colour_rgb.call(s0,0,147,55),((s0.poisoned * s0.image_alpha) * 0.025));
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,0,151,78),0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,s0.poisonhittimer);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((s0.hittimer > 0)))) {
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,0,0),0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,s0.hittimer);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((s0.draggedAway > 0)))) {
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,200,200),0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,(s0.draggedAway / 30));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((s0.teleporting > 0)))) {
$F.d3d_set_fog.call(s0,true,s0.teleportColor,0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,(s0.teleporting / 30));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((s0.frozen > 6)))) { $f.draw_sprite_ext.call(s0,(300/*ice_tray*/),0,s0.x,s0.y,(s0.image_xscale * s0.scale),(s0.image_yscale * s0.scale),0,(16777215),(((s0.frozen - 6)) * 8)); }
if ($t((((((s0.hp > 0) && (s0.hp < s0.maxhp)) && $t($F.check_item.call(s0,0,7))) && (!($t(s0.boss))))))) {
$f.draw_sprite_ext.call(s0,(204/*enemy_hpbar*/),0,(s0.x - 13),(s0.y - s0.hpbaroffset),1,1,0,s0.image_blend,s0.canbeseensmooth);
$f.draw_sprite_ext.call(s0,(204/*enemy_hpbar*/),1,(s0.x - 13),(s0.y - s0.hpbaroffset),(s0.hp / s0.maxhp),1,0,s0.image_blend,s0.canbeseensmooth);
$f.draw_sprite_ext.call(s0,(204/*enemy_hpbar*/),2,(s0.x - 13),(s0.y - s0.hpbaroffset),(s0.hp / s0.maxhp),1,0,s0.image_blend,(((s0.hp / s0.maxhp)) * s0.canbeseensmooth));
if ($t(((s0.frozen > 0)))) { $f.draw_sprite_ext.call(s0,(204/*enemy_hpbar*/),3,(s0.x - 13),(s0.y - s0.hpbaroffset),(s0.hp / s0.maxhp),1,0,s0.image_blend,(s0.frozen * s0.canbeseensmooth)); }
if ($t(((s0.faceArmor > 0)))) { $f.draw_sprite_ext.call(s0,(204/*enemy_hpbar*/),3,(s0.x - 13),(s0.y - s0.hpbaroffset),(s0.faceArmor / 600),1,0,s0.image_blend,s0.canbeseensmooth); }
$f.draw_sprite_ext.call(s0,(204/*enemy_hpbar*/),4,(s0.x - 13),(s0.y - s0.hpbaroffset),1,1,0,s0.image_blend,s0.canbeseensmooth);
}
}
});
$EV("o_enemy","Mouse","4",function(){ const s0 = this;
{
if ($t(((((($G.mouse_type == 1007) && ($G.friendBalled == (-(1)))) && (s0.charmed == (-(1)))) && (!($t(s0.boss))))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(51/*s_teleportIn*/),0.9,1);
$G.friendBalled = s0.object_index;
$G.friendBalledSprite = s0.sprite_index;
$G.mouse_type = 0;
s0.killedbyexplosion = true;
$f.instance_destroy.call(s0);
}
if ($t(((((($G.mouse_type == 1012) && $t((((s0.object_index == (93/*o_stoner*/)) || (s0.object_index == (96/*o_hardy*/)))))) && (s0.charmed == (-(1)))) && (s0.hp > 0))))) {
if ($t((((s0.hp <= 50) && $t($F.check_item.call(s0,0,0)))))) { s0.ifoundhearts = true; }
$F.hit_enemy.call(s0,50,(69/*s_NotchedAxe_dig*/),"hitAnyways");
$G.noActives = false;
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t((((s1.type == $G.mouse_type) && (s1.card_slot == $G.lastclickedcard))))) {
s1.charge -= 30;
if ($t(((s1.charge < 30)))) {
$F.s_play.call(s1,(70/*s_NotchedAxe_broken*/),0.9,0.9);
$G.mouse_type = 0;
s1.charge = 0;
}
}
}
}
}
});
$EV("o_enemy","Mouse","54",function(){ const s0 = this;
{
return;
}
});
$EV("o_enemy","Step","0",function(){ const s0 = this;
{
s0.depth = ($B.room_height - s0.y);
if ($t(((((($G.bossLevel == "o_ragdoll") && (s0.x > $oi(15).levelBorder)) && (!($t(s0.boss)))) && (!($t(s0.flying))))))) {
s0.hp = 0;
s0.hittimer = 2;
}
if ($t(((s0.hittimer > 0)))) { s0.hittimer -= $F.gn.call(s0,0.2); }
if ($t(((s0.outOfTouch > 0)))) { s0.outOfTouch -= $F.gn.call(s0,0.05); }
if ($t(((s0.armortimer > 0)))) { s0.armortimer -= $F.gn.call(s0,0.2); }
if ($t(((s0.poisonhittimer > 0)))) { s0.poisonhittimer -= $F.gn.call(s0,0.2); }
if ($t(((s0.pulledByBOB > 0)))) { s0.pulledByBOB -= $F.gn.call(s0,1); }
if ($t((((s0.poisoned > 0) && (!($t(s0.immunedToGases))))))) {
if ($t(((s0.poisoned <= ((((s0.poisontick - 1)) * 60)))))) {
s0.poisonhittimer = 1.4;
s0.hp -= 10;
$F.s_play.call(s0,(79/*s_tear_splash*/),0.66,0.8);
s0.poisontick -= 1;
}
s0.poisoned -= $F.gn.call(s0,1);
}
if ($t((($t((((s0.y < 45) || (s0.y > (($B.room_height - 45)))))) && (!($t(s0.boss))))))) {
s0.dropNothing = true;
$F.hit_enemy.call(s0,9999,(115/*s_fly_impact*/),"hitAnyways");
}
if ($t(((s0.hp <= 0)))) {
s0.hp = 0;
if ($t((s0.boss))) {
if ($t(((s0.state != (-(1)))))) {
$F.scr_bestiary_increment_kill.call(s0,s0.type);
$f.audio_stop_all.call(s0);
var snd = $f.audio_play_sound.call(s0,(231/*mus_boss_win*/),0.5,0);
$f.audio_sound_gain.call(s0,snd,($G.volumeMusic / 80),0);
$F.s_play.call(s0,(159/*s_ragdoll_skullofdeath*/),0.85,1.1);
$G.shake = 6;
s0.hittimer = 3;
if ($t((($G.gSpeed != 1)))) {
$G.gSpeed = 1;
$F.s_play.call(s0,(62/*s_speed_decrease*/),1,1);
}
s0.state = (-(1));
s0.attack = 0;
s0.timer = 0;
}
} else {
if ($t(((!($t(s0.killedbyexplosion)))))) {
$F.s_play.call(s0,s0.enemyDeathSound,0.8,1);
if ($t(((s0.object_index == (92/*o_squirt*/))))) { $F.s_play.call(s0,(28/*s_spawn_heart*/),0.8,1); }
} else {
$F.s_play.call(s0,$f.choose.call(s0,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.8,1.1);
}
if ($t(((!($t(s0.dropNothing)))))) {
$F.scr_bestiary_increment_kill.call(s0,s0.type);
if ($t((s0.ifoundpills))) {
$F.s_play.call(s0,(187/*s_pillprize*/),0.88,1);
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 6),(79/*o_pickup_pill*/));
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
}
if ($t(((($t(s0.ifoundhearts) && ($G.bossLevel == "")) && (!($t($G.noHearts))))))) {
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.88,1);
for (let $r1 = 0, $r1n = (3); $r1 < $r1n; $r1++) {
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = ((s0.y + 5) + $f.random.call(s0,16));
s0.a.direction = $f.random_range.call(s0,70,110);
s0.a.speed = 1;
s0.a.image_xscale = 0.66;
s0.a.image_yscale = 0.66;
s0.a.value = 25;
}
}
if ($t((s0.ifoundmoney))) {
$F.s_play.call(s0,(210/*s_kaching*/),0.88,1);
for (let $r2 = 0, $r2n = (3); $r2 < $r2n; $r2++) {
s0.a = $F.drop_coin.call(s0,true);
s0.a.limit = ((s0.y + 5) + $f.random.call(s0,16));
}
}
if ($t(((($t(s0.killedBySpikes) && ($G.bossLevel == "")) && (!($t($G.noHearts))))))) {
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.88,1);
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = ((s0.y + 5) + $f.random.call(s0,16));
s0.a.direction = $f.random_range.call(s0,70,110);
s0.a.speed = 1;
s0.a.image_xscale = 0.66;
s0.a.image_yscale = 0.66;
s0.a.value = 25;
}
if ($t(((($G.bossLevel == "") && (!($t($G.noCoins))))))) {
if ($t((($oi(15).enemiesforthenextcoin >= ((8 - $f.ceil.call(s0,($oi(15).totalwaves / 10)))))))) {
$F.drop_coin.call(s0,true);
$oi(15).enemiesforthenextcoin = 0;
} else { if ($t((($f.random.call(s0,20) < 10)))) {
$oi(15).enemiesforthenextcoin += s0.greed;
} }
}
}
if ($t((((s0.sprite_index == (246/*o_mulliboom_ingame*/)) && (!($t(s0.defused))))))) {
$F.instance_explode.call(s0,false,false,true,false,(30/*s_boom*/));
} else {
if ($t(((s0.sprite_index == (264/*o_hardhead_ingame*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (270/*hardhead_skull*/);
s0.a.image_speed = $F.gn.call(s0,0.33);
s0.a.image_xscale = ((s0.scale * (-(s0.charmed))) * s0.image_xscale);
s0.a.image_yscale = s0.scale;
s0.a.depth = 800;
s0.a.explodedenemy = true;
}
if ($t((((s0.object_index == (102/*o_mrShy*/)) && (s0.faceArmor > 0))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (245/*o_mrShy_maskDrop*/);
s0.a.image_speed = $F.gn.call(s0,0.33);
s0.a.image_xscale = ((s0.scale * (-(s0.charmed))) * s0.image_xscale);
s0.a.image_yscale = s0.scale;
s0.a.depth = 800;
s0.a.explodedenemy = true;
s0.a.direction = $f.random_range.call(s0,330,360);
s0.a.speed = 1;
}
if ($t(((s0.object_index == (97/*o_whale*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (340/*whale_death*/);
s0.a.image_speed = $F.gn.call(s0,0.225);
s0.a.image_xscale = ((s0.scale * (-(s0.charmed))) * s0.image_xscale);
s0.a.image_yscale = s0.scale;
s0.a.depth = 800;
s0.a.explodedenemy = true;
}
if ($t((($t(s0.killedbyexplosion) && (s0.explodedsprite != (-(1))))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = s0.explodedsprite;
s0.a.image_speed = $F.gn.call(s0,0.2);
s0.a.image_xscale = ((s0.scale * (-(s0.charmed))) * s0.image_xscale);
s0.a.image_yscale = s0.scale;
s0.a.depth = 800;
s0.a.explodedenemy = true;
} else { if ($t(((s0.bloodexplosiontype != (-(1)))))) {
if ($t((((s0.bloodtype != (-(1))) && (s0.x < $oi(15).levelBorder))))) {
for (s0.i = 0; (s0.i < 3); s0.i += 1) {
s0.b = $F.instance_create.call(s0,(s0.x + $f.random_range.call(s0,(-(4)),4)),(s0.y + $f.random_range.call(s0,(-(8)),2)),(111/*blood*/));
if ($t(((s0.poisoned > 10)))) { s0.b.sprite_index = (174/*s_blood_green*/); } else { if ($t(((s0.charmed == 1)))) { s0.b.sprite_index = (181/*s_blood_charmed*/); } else { if ($t(((s0.frozen > 0.66)))) { s0.b.sprite_index = (173/*s_blood_frozen*/); } else { s0.b.sprite_index = s0.bloodtype; } } }
}
}
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
if ($t(((s0.poisoned > 10)))) { s0.ex.sprite_index = (162/*blood_explosion_green*/); } else { if ($t(((s0.charmed == 1)))) { s0.ex.sprite_index = (164/*blood_explosion_charmed*/); } else { if ($t(((s0.frozen > 0.66)))) { s0.ex.sprite_index = (161/*blood_explosion_frozen*/); } else { s0.ex.sprite_index = s0.bloodexplosiontype; } } }
} }
}
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t((((((s1.type >= 1000) && (s1.type < 10000)) && (s1.charge < s1.charge_max)) && $t(s1.canBeCharged))))) {
if ($t(((s1.charge < ((s1.charge_max - ((20 * s0.greed)))))))) {
s1.charge += ((20 * s0.greed));
} else {
$F.s_play.call(s1,(193/*s_beep*/),0.9,1);
s1.charge = s1.charge_max;
}
s1.charge_blink = 1;
}
}
if ($t(((((s0.object_index == (97/*o_whale*/)) && (!($t($G.noHearts)))) && ($G.bossLevel == ""))))) {
if ($t(((s0.eatenBaby != (-(1)))))) {
for (s0.i = 0; (s0.i < (($F.get_baby_data.call(s0,"price",s0.eatenBaby) / 25))); s0.i += 1) {
var n = (360 / (($F.get_baby_data.call(s0,"price",s0.eatenBaby) / 25)));
s0.a = $F.instance_create.call(s0,(s0.x + $f.lengthdir_x.call(s0,24,(n * s0.i))),(s0.y + $f.lengthdir_y.call(s0,24,(n * s0.i))),(77/*o_pickup_heart*/));
s0.a.limit = (((s0.y + $f.lengthdir_y.call(s0,24,(n * s0.i))) + 5) + $f.random.call(s0,16));
s0.a.direction = (n * s0.i);
s0.a.speed = 1;
s0.a.image_xscale = 0.66;
s0.a.image_yscale = 0.66;
s0.a.value = 25;
s0.a.toBrazil = true;
}
$F.s_play.call(s0,(13/*s_baby_sacrifice*/),0.8,1);
}
}
$f.instance_destroy.call(s0);
}
}
if ($t(((((((s0.x < 210) && (s0.charmed == (-(1)))) && (!($t(s0.boss)))) && $t($oi(15).salvation)) && (s0.object_index != (99/*o_moms_hand*/)))))) {
var xRaw = $f.floor.call(s0,(s0.x / 45));
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.fs = $F.instance_create.call(s0,(((xRaw * 45)) + 22),(((yRaw * 45)) + 38),(107/*flame_spawner*/));
s0.fs.mode = 3;
$oi(15).salvation = false;
} else { if ($t((((((s0.x < 180) && (s0.charmed == (-(1)))) && (!($t(s0.boss)))) && (s0.object_index != (99/*o_moms_hand*/)))))) {
s0.comingthrough = true;
if ($t(((s0.frozen > 0)))) {
$F.s_play.call(s0,$f.choose.call(s0,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.66,1);
s0.a = $F.instance_create.call(s0,$X.other.x,$X.other.y,(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.frozen = 0;
}
} }
if ($t((s0.comingthrough))) {
if ($t(((s0.image_index >= s0.comingthroughlastframe)))) { s0.image_index = 0; }
$f.move_towards_point.call(s0,66,186,(s0.speedmod * 2));
if ($t((((s0.x < 68) && ($G.gameover == 0))))) {
($G.deaths++);
$F.save_data.call(s0,"deaths",$G.deaths);
if ($t(((($G.gameMode == 0) || ($G.gameMode == 1))))) { $F.json_delete.call(s0,$G.currentRunFile); }
$G.gameover = 1;
$oi(15).gMessage = $f.irandom.call(s0,18);
$f.audio_stop_all.call(s0);
$F.s_play.call(s0,(39/*s_camethrough*/),1,1);
$F.s_play.call(s0,$f.choose.call(s0,(35/*s_mom_1*/),(36/*s_mom_2*/),(37/*s_mom_3*/),(38/*s_mom_4*/)),1,1);
$F.clear_room.call(s0);
}
}
if ($t(((s0.frozen > 0)))) {
if ($t(((s0.frozen > 6)))) { s0.frozen -= $F.gn.call(s0,0.01); } else { s0.frozen -= $F.gn.call(s0,0.05); }
} else {
s0.frozen = 0;
}
var nearestJS = $f.instance_nearest.call(s0,s0.x,s0.y,(57/*o_baby_JuicySack*/));
if ($t((($t($f.collision_rectangle.call(s0,(s0.x - 5),(s0.y - 5),(s0.x + 5),(s0.y + 5),(112/*web*/),false,true)) || $t((((nearestJS != (-(4))) && ($f.distance_to_object.call(s0,nearestJS) < ((45 * nearestJS.strong)))))))))) {
if ($t((((((s0.webbed < 3) && (!($t(s0.flying)))) && (!($t(s0.immunedToWebs)))) && (s0.charmed == (-(1))))))) { s0.webbed += 0.1; }
} else { if ($t(((s0.webbed > 0)))) {
s0.webbed -= $F.gn.call(s0,0.05);
} else {
s0.webbed = 0;
} }
s0.canbeseensmooth += ((((s0.canbeseen - s0.canbeseensmooth)) * 0.1));
s0.eye_smooth += ((((((s0.x > $B.room_width)) - s0.eye_smooth)) * 0.2));
if ($t((((s0.x > (($B.room_width + 45))) && (s0.charmed == 1))))) { $f.instance_destroy.call(s0); }
if ($t((((s0.draggedAway > 0) && (!($t(s0.boss))))))) {
s0.comingthrough = false;
s0.draggedAway -= 1;
if ($t(((s0.charmed == (-(1)))))) { s0.x += ((((($B.room_width - 22) - s0.x)) * $F.gn.call(s0,0.1))); } else { s0.x += ((((202 - s0.x)) * $F.gn.call(s0,0.1))); }
$F.gridFix.call(s0);
s0.speed = 0;
}
if ($t(((((s0.teleporting > 0) && (s0.draggedAway <= 0)) && (!($t(s0.boss))))))) {
s0.teleporting -= 1;
if ($t((((s0.lastTeleporter != (-(1))) && $t($f.instance_exists.call(s0,s0.lastTeleporter)))))) {
s0.actualY = $f.floor.call(s0,(((s0.lastTeleporter.y + 40)) / 45));
s0.x += ((((((s0.lastTeleporter.x + 22)) - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += ((((((s0.lastTeleporter.y + 39)) - s0.y)) * $F.gn.call(s0,0.1)));
s0.outOfTouch = 1;
}
}
if ($t(((!($t(s0.dangersensetimer)))))) { s0.dangersensetimer = 6; }
s0.dangersensetimer -= $F.gn.call(s0,1);
}
});
$EV("o_entity","Create","0",function(){ const s0 = this;
{
s0.maxhp = 200;
s0.hp = 200;
s0.faceArmor = 0;
s0.hpbaroffset = 58;
s0.dontSplit = false;
s0.hittimer = 0;
s0.armortimer = 0;
s0.poisontick = 10;
s0.poisonhittimer = 0;
s0.penetratedBy = (-(1));
s0.comingthrough = false;
s0.comingthroughlastframe = 11.5;
s0.pushed = 0;
s0.pusheddir = 180;
s0.scale = 1;
s0.shadowscale = 1;
s0.canbepushed = true;
s0.toughtopush = false;
s0.toughtokill = false;
s0.canbeseen = true;
s0.canbeseensmooth = 1;
s0.fliesabovebabies = false;
s0.flying = false;
s0.hardheaded = false;
s0.immunedToWebs = false;
s0.immunedToFrozen = false;
s0.immunedToGases = false;
s0.immunedToFire = false;
s0.canBeChampion = true;
s0.greed = 1;
s0.frozen = 0;
s0.webbed = 0;
s0.poisoned = 0;
s0.drawLayer = (209/*o_gaper_layer*/);
s0.bloodexplosiontype = (160/*blood_explosion*/);
s0.bloodtype = (172/*s_blood*/);
s0.damage = 8;
s0.killedbyexplosion = false;
s0.dropNothing = false;
s0.explodedsprite = (-(1));
s0.enemyDeathSound = $f.choose.call(s0,(109/*s_enemy_death_1*/),(110/*s_enemy_death_2*/),(111/*s_enemy_death_3*/));
s0.ifoundpills = false;
s0.ifoundhearts = false;
s0.ifoundmoney = false;
s0.ifoundclones = false;
s0.ifoundspeed = false;
s0.huetimer = 0;
s0.hue = 0;
s0.draw_shadow = true;
s0.draw_evil_eye = true;
s0.eye_smooth = 0;
s0.type = 0;
s0.charmed = (-(1));
s0.draggedAway = 0;
s0.teleporting = 0;
s0.teleportColor = 16777215;
s0.lastTeleporter = (-(1));
s0.dangersensetimer = 0;
s0.boss = false;
s0.speedUpByPlum = false;
s0.smoothSpeed = 0;
s0.hittedByChubber = (-(1));
s0.spawnImpOnDeath = false;
s0.killedBySpikes = false;
s0.pulledByBOB = 0;
}
});
$EV("o_fatty","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_fatty","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.stomptimer = 0;
s0.maxhp = 500;
s0.hp = 500;
s0.hpbaroffset = 58;
s0.speedmod = $f.random_range.call(s0,0.15,0.3);
s0.scale = 1.15;
s0.shadowscale = 1.15;
s0.farding = 0;
s0.toughtopush = true;
s0.greed = 3;
s0.damage = 10;
s0.drawLayer = (222/*o_fatty_layer*/);
s0.explodedsprite = (224/*fatty_exploded*/);
s0.comingthroughlastframe = 11.5;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_fatty","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_fatty","Step_0");
$F.check_pushed.call(s0,true);
if ($t((((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.farding == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 11.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 7) && (s0.image_index <= 9)))) || (s0.image_index < 1.5))))) {
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod / 4),true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 3),true);
if ($t((((s0.stomptimer == 1) && (s0.x < (($B.room_width + 16))))))) {
$F.s_play.call(s0,(40/*s_stomp*/),0.8,0.95);
s0.stomptimer = 0;
}
} else {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
s0.stomptimer = 1;
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t((((s0.image_index < 12) || (s0.image_index > 15.5))))) { s0.image_index = 12; }
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 14)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) { $F.hit_baby.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/))); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/))); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/)),"hitFace"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((20 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t((((((((($f.irandom.call(s0,60) == 1) && (s0.charmed == (-(1)))) && (s0.farding == 0)) && (s0.x > 360)) && (s0.x < (($B.room_width + 16)))) && (s0.image_index >= 2.5)) && (s0.image_index < 4))))) {
s0.image_index = 0;
s0.farding = 1;
}
if ($t(((s0.farding > 0)))) {
if ($t(((s0.image_index < 16)))) { s0.image_index = 16; }
s0.image_speed = $F.sped.call(s0,s0.speedmod,false);
s0.hspeed = 0;
if ($t((((s0.image_index >= 21) && (s0.farding == 1))))) {
$F.instance_fart.call(s0,false,0,false);
s0.farding = 2;
}
if ($t(((s0.image_index >= 25)))) {
s0.image_index = 8;
s0.farding = 0;
}
}
if ($t((((s0.target != (-(4))) && (!($t(s0.farding))))))) {
s0.attacking = true;
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((20 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_firePit","Create","0",function(){ const s0 = this;
{
s0.image_speed = 0;
s0.timer = 0;
s0.firePitPower = 1000;
}
});
$EV("o_firePit","Step","0",function(){ const s0 = this;
{
if ($t(((s0.image_index > ((s0.image_number - 0.5)))))) {
s0.sp = $F.instance_create.call(s0,s0.x,s0.y,(17/*o_spot*/));
$f.instance_destroy.call(s0);
}
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer >= s0.firePitPower)))) { s0.image_speed = $F.gn.call(s0,0.2); }
}
});
$EV("o_fly","Alarm","0",function(){ const s0 = this;
{
if ($t((((((($oi(15).totalwaves > 8) && (!($t(s0.cantBeDouble)))) && ($f.irandom.call(s0,3) == 1)) && (s0.sprite_index == (213/*o_fly_idle*/))) && ($G.level >= 2))))) { s0.sprite_index = (217/*fly_double*/); }
if ($t(((((((($oi(15).totalwaves > 15) && $t($G.hardmode)) && (!($t(s0.cantBeDouble)))) && ($f.irandom.call(s0,6) == 1)) && (s0.sprite_index == (213/*o_fly_idle*/))) && ($G.level >= 2))))) { s0.sprite_index = (219/*fly_quad*/); }
}
});
$EV("o_fly","Collision","o_baby",function(){ const s0 = this;
{
if ($t(((((!($t(s0.pushed))) && (s0.charmed == (-(1)))) && $t($X.other.canbeseen))))) {
for (const s1 of $with(s0, ($X.other))) { $F.hit_baby.call(s1,s0.damage,(115/*s_fly_impact*/)); }
if ($t(((s0.sprite_index == (213/*o_fly_idle*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.image_xscale = (s0.scale * (-(s0.charmed)));
if ($t(((s0.charmed == 1)))) { s0.a.sprite_index = (216/*fly_explode_charmed*/); } else { s0.a.sprite_index = (215/*fly_explode*/); }
} else {
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
if ($t(((s0.frozen > 0.66)))) { s0.ex.sprite_index = (161/*blood_explosion_frozen*/); }
}
$f.instance_destroy.call(s0);
}
}
});
$EV("o_fly","Collision","o_enemy",function(){ const s0 = this;
{
if ($t(((((s0.pushed == 0) && (!($t($X.other.fliesabovebabies)))) && $t((($t(((($X.other.charmed == 1) && (s0.charmed == (-(1)))))) || $t(((($X.other.charmed == (-(1))) && (s0.charmed == 1))))))))))) {
for (const s1 of $with(s0, ($X.other))) { $F.hit_enemy.call(s1,s0.damage,(115/*s_fly_impact*/),"hitFace"); }
if ($t(((s0.sprite_index == (213/*o_fly_idle*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.image_xscale = (s0.scale * (-(s0.charmed)));
if ($t(((s0.charmed == 1)))) { s0.a.sprite_index = (216/*fly_explode_charmed*/); } else { s0.a.sprite_index = (215/*fly_explode*/); }
} else {
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
if ($t(((s0.frozen > 0.66)))) { s0.ex.sprite_index = (161/*blood_explosion_frozen*/); }
}
$f.instance_destroy.call(s0);
}
}
});
$EV("o_fly","Collision","o_tile",function(){ const s0 = this;
{
if ($t((((s0.pushed == 0) && (s0.charmed == 1))))) {
for (const s1 of $with(s0, ($X.other))) { $F.hit_tile.call(s1,s0.damage,(115/*s_fly_impact*/)); }
if ($t(((s0.sprite_index == (213/*o_fly_idle*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.image_xscale = (s0.scale * (-(s0.charmed)));
if ($t(((s0.charmed == 1)))) { s0.a.sprite_index = (216/*fly_explode_charmed*/); } else { s0.a.sprite_index = (215/*fly_explode*/); }
} else {
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
if ($t(((s0.frozen > 0.66)))) { s0.ex.sprite_index = (161/*blood_explosion_frozen*/); }
}
$f.instance_destroy.call(s0);
}
}
});
$EV("o_fly","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_fly","Create_0");
s0.maxhp = 50;
s0.hp = 50;
s0.hpbaroffset = 38;
s0.speedmod = $f.random_range.call(s0,0.5,0.66);
s0.damage = 25;
s0.drawLayer = (214/*o_fly_layer*/);
(s0.alarm ??= [])[0] = 1;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.greed = 0;
s0.canBeChampion = false;
s0.flying = true;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.cantBeDouble = false;
}
});
$EV("o_fly","Destroy","0",function(){ const s0 = this;
{
$inh(s0,"o_fly","Destroy_0");
if ($t((((((s0.sprite_index == (217/*fly_double*/)) && (!($t(s0.killedbyexplosion)))) && (!($t(s0.dontSplit)))) && (!($t(s0.ifoundclones))))))) {
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 90;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 270;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
}
if ($t((((((s0.sprite_index == (219/*fly_quad*/)) && (!($t(s0.killedbyexplosion)))) && (!($t(s0.dontSplit)))) && (!($t(s0.ifoundclones))))))) {
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 0;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 90;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 180;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 270;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
}
}
});
$EV("o_fly","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_fly","Step_0");
$F.check_pushed.call(s0,false);
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),false);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,false))) * (-(s0.charmed)));
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t(((s0.sprite_index == (217/*fly_double*/))))) { s0.drawLayer = (218/*o_fly_double_layer*/); }
if ($t(((s0.sprite_index == (219/*fly_quad*/))))) { s0.drawLayer = (220/*o_fly_quad_layer*/); }
}
});
$EV("o_freezer","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_freezer","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 400;
s0.hp = 400;
s0.hpbaroffset = 66;
s0.speedmod = $f.random_range.call(s0,0.175,0.32);
s0.scale = 1.125;
s0.shadowscale = 1.125;
s0.greed = 3;
s0.flying = true;
s0.immunedToFrozen = true;
s0.drawLayer = (280/*o_freezer_layer*/);
s0.explodedsprite = (281/*freezer_exploded*/);
s0.comingthroughlastframe = 3.5;
s0.damage = 20;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_freezer","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_freezer","Draw_0");
}
});
$EV("o_freezer","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_freezer","Step_0");
$F.check_pushed.call(s0,false);
if ($t((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 3.5)))) { s0.image_index = 0; }
if ($t(((s0.pushed == 0)))) { s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed))); }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
if ($t((((s0.x > (($B.room_width - 60))) && (s0.charmed == (-(1))))))) { s0.x += ((((($B.room_width - 60) - s0.x)) * $F.gn.call(s0,0.05))); }
if ($t((((s0.outOfTouch > 0) && (s0.pushed == 0))))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.pushed == 0)))) { s0.hspeed = 0; }
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.eatingtimer == 0)))) {
$F.s_play.call(s0,(141/*s_freezer_charge*/),0.9,1);
s0.eatingtimer = 1;
}
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.eatingtimer < 2)))) { s0.x += ((((((s0.target.x + ((125 * (-(s0.charmed)))))) - s0.x)) * $F.gn.call(s0,0.1))); }
if ($t((((s0.eatingtimer == 1) && (s0.image_index >= 13))))) {
if ($t(((s0.teleporting <= 0)))) {
var push = 0;
if ($t(((s0.charmed == (-(1)))))) { push = 0; } else { push = 180; }
s0.pushed = 0.5;
s0.pusheddir = push;
}
$F.s_play.call(s0,(142/*s_freezer_shot*/),0.9,1.1);
var dir = $f.point_direction.call(s0,s0.x,(s0.y - 20),s0.target.x,(s0.target.y - 20));
s0.st = $F.shoot_tear.call(s0,dir,dir,5,s0.damage,2,(-(22)));
if ($t(((s0.charmed == (-(1)))))) { s0.st.friendly = false; } else { s0.st.image_blend = $f.make_colour_rgb.call(s0,255,124,216); }
s0.eatingtimer = 2;
}
}
if ($t(((s0.image_index >= 16.5)))) {
s0.attacking = false;
s0.eatingtimer = 0;
s0.target = (-(4));
}
}
}
if ($t(((s0.charmed == 1)))) { s0.damage = 50; }
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else {
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((70 * (-(s0.charmed))))),(s0.y - 60),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 60),false,true);
if ($t(((((baby != (-(4))) && (s0.x < (($B.room_width - 80)))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_gaper","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_gaper","Create_0");
s0.attacking = false;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 200;
s0.hp = 200;
s0.hpbaroffset = 48;
s0.speedmod = $f.random_range.call(s0,0.225,0.425);
if ($t(((($oi(15).totalwaves < 4) || ($G.challengeType == 1))))) { s0.speedmod = $f.random_range.call(s0,0.2,0.325); }
if ($t((($f.irandom.call(s0,4) == 1)))) {
s0.sprite_index = (211/*gaper_happy*/);
s0.drawLayer = (212/*o_gaper_happy_layer*/);
}
s0.explodedsprite = (210/*gaper_exploded*/);
s0.comingthroughlastframe = 11.5;
}
});
$EV("o_gaper","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_gaper","Step_0");
$F.check_pushed.call(s0,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 11.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 6) && (s0.image_index <= 8)))) || (s0.image_index < 1.5))))) {
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod / 4),true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 4),true);
} else {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 12)))) { s0.image_index = 12; }
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 14)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.frost_bite.call(s1);
$F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/));
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((12 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((12 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_gurgle","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_gurgle","Create_0");
s0.attacking = 0;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 666;
s0.hp = 666;
s0.hpbaroffset = 48;
s0.speedmod = $f.random_range.call(s0,0.2,0.33);
s0.drawLayer = (261/*o_gurgle_layer*/);
s0.explodedsprite = (210/*gaper_exploded*/);
s0.bloodexplosiontype = (162/*blood_explosion_green*/);
s0.bloodtype = (174/*s_blood_green*/);
s0.greed = 3;
s0.comingthroughlastframe = 11.5;
s0.shooting = 0;
s0.shoottimer = 0;
s0.standing = 0;
s0.maxstand = $f.choose.call(s0,30,75);
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.fuckThisShitImOut = false;
}
});
$EV("o_gurgle","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_gurgle","Draw_0");
}
});
$EV("o_gurgle","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_gurgle","Step_0");
$F.check_pushed.call(s0,true);
if ($t((((s0.hittimer > 0) && (s0.shoottimer > 100))))) { s0.shoottimer = 100; }
if ($t((((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.shooting == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((!($t(s0.standing)))))) {
s0.canbepushed = true;
if ($t(((s0.image_index >= 11.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 6) && (s0.image_index <= 8)))) || (s0.image_index < 1.5))))) {
s0.hspeed = (((-($F.sped.call(s0,(s0.speedmod / 4),true))) * (-(s0.charmed))) * s0.image_xscale);
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 4),true);
} else {
s0.hspeed = (((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed))) * s0.image_xscale);
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
}
if ($t(((s0.charmed == (-(1)))))) {
if ($t(((($oi(15).totalwaves == $G.maxwaves) && ($F.not_gurgle.call(s0) <= 0))))) {
s0.image_xscale = (-(1));
s0.draw_evil_eye = false;
}
if ($t((((((s0.x < 580) && ($F.instance_target.call(s0,s0.x,s0.y,s0.x,(s0.y - 5),180,(s0.y + 5),(23/*o_baby*/),0,true,true,s0.id) != (-(4)))) && (s0.image_index <= 1)) && (s0.image_xscale != (-(1))))))) { s0.standing = true; }
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
} else {
s0.canbepushed = false;
s0.hspeed = 0;
if ($t((((s0.image_index < 16) || (s0.image_index >= 19.5))))) { s0.image_index = 16; }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 3),true);
s0.shoottimer += $F.sped.call(s0,1,false);
if ($t(((($F.instance_target.call(s0,s0.x,s0.y,s0.x,(s0.y - 5),180,(s0.y + 5),(23/*o_baby*/),0,true,true,s0.id) != (-(4))) && (s0.charmed == (-(1))))))) {
if ($t(((s0.shoottimer > ((200 + ((50 * $f.instance_number.call(s0,(89/*o_gurgle*/)))))))))) {
s0.shooting = 1;
s0.shoottimer = 0;
}
} else {
s0.standing = false;
}
if ($t(((($oi(15).totalwaves == $G.maxwaves) && ($F.not_gurgle.call(s0) <= 0))))) { s0.standing = false; }
}
}
if ($t((s0.attacking))) {
if ($t((((s0.image_index < 12) || (s0.image_index >= 15.5))))) { s0.image_index = 12; }
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 14)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.frost_bite.call(s1);
$F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/));
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((12 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t(((s0.shooting >= 1)))) {
if ($t(((s0.image_index < 19)))) { s0.image_index = 19; }
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t((((s0.image_index >= 20) && (s0.shooting == 1))))) {
s0.shooting = 2;
$F.s_play.call(s0,(125/*s_gurgle_inhale*/),1,1.2);
}
if ($t((((s0.image_index >= 27) && (s0.shooting == 2))))) {
s0.shooting = 3;
s0.arc = $F.shoot_arc.call(s0,s0.x,s0.y,s0.x,(s0.y - 5),180,(s0.y + 5),(23/*o_baby*/),0,true,true,30);
s0.arc.shiftX = ((-(6)) * s0.image_xscale);
$F.s_play.call(s0,(126/*s_gurgle_scream*/),0.8,1);
}
if ($t((((s0.image_index >= 31.5) || (s0.charmed == 1))))) { s0.shooting = 0; }
}
if ($t((((s0.x > (($B.room_width + 90))) && (s0.image_xscale == (-(1))))))) { $f.instance_destroy.call(s0); }
if ($t((((s0.target != (-(4))) && (!($t(s0.shooting))))))) {
s0.attacking = true;
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((12 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_hardhead","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_hardhead","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 320;
s0.hp = 320;
s0.hpbaroffset = 58;
s0.speedmod = $f.random_range.call(s0,0.175,0.32);
s0.scale = 1.1;
s0.shadowscale = 1.1;
s0.hardheaded = true;
s0.greed = 3;
s0.drawLayer = (265/*o_hardhead_layer*/);
if ($t(((($f.irandom.call(s0,4) == 1) && ($G.level >= 9))))) { s0.sprite_index = (266/*o_hardhead_red*/); }
s0.comingthroughlastframe = 7.5;
s0.shaked = 0;
s0.damage = 25;
s0.headsound = 0;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_hardhead","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_hardhead","Draw_0");
if ($t(((s0.sprite_index == (264/*o_hardhead_ingame*/))))) {
var headshake = 0;
if ($t(((s0.shaked > 0)))) {
if ($t(((((s0.shaked % 4)) == 0)))) { headshake = (s0.shaked * 0.025); } else { headshake = (s0.shaked * (-(0.025))); }
}
$f.draw_sprite_ext.call(s0,(263/*hardhead_hat*/),s0.image_index,(s0.x + headshake),(s0.y + ((s0.shaked * 0.066))),((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,(1 * s0.image_alpha));
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,200,200,200),0,0);
$f.draw_sprite_ext.call(s0,(263/*hardhead_hat*/),s0.image_index,(s0.x + headshake),(s0.y + ((s0.shaked * 0.066))),((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,(16777215),((0.0066 * s0.shaked) * s0.image_alpha));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
$f.draw_sprite_ext.call(s0,(263/*hardhead_hat*/),s0.image_index,(s0.x + headshake),(s0.y + ((s0.shaked * 0.066))),((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,(255),((0.01 * s0.eatingtimer) * s0.image_alpha));
}
}
});
$EV("o_hardhead","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_hardhead","Step_0");
if ($t(((s0.shaked > 0)))) { s0.shaked -= 1; }
$F.check_pushed.call(s0,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 7.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 2) && (s0.image_index <= 3)))) || (s0.image_index > 6))))) {
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod / 3),true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 3),true);
} else {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 8)))) { s0.image_index = 8; }
if ($t((((s0.headsound == 0) && (s0.image_index < 11))))) {
$F.s_play.call(s0,(119/*s_trite_jump*/),0.95,1.1);
s0.headsound = 1;
}
if ($t((((s0.headsound == 1) && (s0.image_index >= 16))))) {
$F.s_play.call(s0,(115/*s_fly_impact*/),0.95,1.1);
s0.headsound = 0;
}
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.08,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 14.5)))) { s0.image_index = 11; }
if ($t((((s0.eatingtimer >= 60) && (s0.image_index >= 11))))) {
var push = 0;
if ($t(((s0.charmed == (-(1)))))) { push = 0; } else { push = 180; }
if ($t(((s0.x > (($oi(15).levelBorder - 100)))))) { s0.pushed = 0.125; } else { s0.pushed = 1; }
s0.pusheddir = push;
$F.s_play.call(s0,(127/*s_hardhead_shoot*/),0.85,1.1);
s0.st = $F.shoot_tear.call(s0,90,(180 - push),4,s0.damage,1,(-(20)));
if ($t(((s0.charmed == (-(1)))))) { s0.st.friendly = false; }
s0.st2 = $F.shoot_tear.call(s0,(180 - push),(180 - push),4,s0.damage,1,(-(20)));
if ($t(((s0.charmed == (-(1)))))) { s0.st2.friendly = false; }
s0.st3 = $F.shoot_tear.call(s0,270,(180 - push),4,s0.damage,1,(-(20)));
if ($t(((s0.charmed == (-(1)))))) { s0.st3.friendly = false; }
if ($t(((s0.sprite_index == (266/*o_hardhead_red*/))))) {
s0.st4 = $F.shoot_tear.call(s0,90,(180 - push),4,s0.damage,1,(-(20)));
if ($t(((s0.charmed == (-(1)))))) { s0.st4.friendly = false; }
s0.st4.anglepower = 2.7;
s0.st5 = $F.shoot_tear.call(s0,270,(180 - push),4,s0.damage,1,(-(20)));
if ($t(((s0.charmed == (-(1)))))) { s0.st5.friendly = false; }
s0.st5.anglepower = 2.7;
}
s0.eatingtimer = 0;
} else {
s0.eatingtimer += $F.sped.call(s0,1,false);
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((90 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) {
s0.target = (-(4));
s0.eatingtimer = 0;
}
}
}
}
if ($t(((s0.sprite_index == (266/*o_hardhead_red*/))))) {
s0.drawLayer = (268/*o_hardhead_red_layer*/);
s0.hardheaded = false;
}
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else {
if ($t(((s0.image_index >= 17.5)))) { s0.attacking = false; }
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((90 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t(((((baby != (-(4))) && (s0.x < (($B.room_width - 45)))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_hardy","Alarm","0",function(){ const s0 = this;
{
if ($t((((($f.random.call(s0,30) < 10) && ($f.instance_number.call(s0,(67/*o_tile*/)) < 5)) && (s0.x > $B.room_width))))) {
var yRaw = $f.floor.call(s0,(s0.y / 45));
if ($t(((!($t($f.place_meeting.call(s0,($B.room_width + 12),(((yRaw * 45)) + 33),(67/*o_tile*/)))))))) {
if ($t(((($f.irandom.call(s0,66) < 2) && ($G.level > 4))))) {
s0.fr = $F.instance_create.call(s0,($B.room_width + 12),(((yRaw * 45)) + 33),(70/*o_iceberg*/));
s0.fr.trappedbaby = (-(1));
s0.fr.sprite_index = (307/*s_safe*/);
} else {
s0.fr = $F.instance_create.call(s0,($B.room_width + 12),(((yRaw * 45)) + 33),(69/*o_sorbet*/));
s0.fr.trappedbaby = (-(1));
}
}
}
}
});
$EV("o_hardy","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_hardy","Create_0");
s0.attacking = false;
s0.squirttimer = 0;
s0.target = (-(4));
s0.headsound = 0;
s0.maxhp = 500;
s0.hp = 500;
s0.hpbaroffset = 58;
s0.speedmod = $f.random_range.call(s0,0.175,0.25);
s0.scale = 1.15;
s0.shadowscale = 1.15;
s0.immunedToWebs = true;
s0.immunedToFrozen = true;
s0.immunedToGases = true;
s0.canBeChampion = false;
s0.canbepushed = false;
s0.toughtopush = true;
s0.toughtokill = true;
s0.greed = 9;
s0.drawLayer = (230/*o_squirt_layer*/);
s0.explodedsprite = (231/*squirt_exploded*/);
s0.comingthroughlastframe = 3.5;
s0.damage = 60;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.bloodexplosiontype = (187/*s_explosion_gray*/);
s0.bloodtype = (-(1));
s0.enemyDeathSound = (30/*s_boom*/);
(s0.alarm ??= [])[0] = 1;
}
});
$EV("o_hardy","Destroy","0",function(){ const s0 = this;
{
$inh(s0,"o_hardy","Destroy_0");
if ($t(((((!($t(s0.killedbyexplosion))) && (!($t(s0.dontSplit)))) && (!($t(s0.ifoundclones))))))) {
s0.fl = $F.instance_create.call(s0,s0.x,s0.y,(92/*o_squirt*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 180;
s0.fl.sprite_index = (233/*o_dip_ingame*/);
s0.fl.greed = 0;
s0.fl.damage = 10;
if ($t((($t($F.check_item.call(s0,0,11)) && (s0.charmed == (-(1))))))) {
s0.fl.charmed = 1;
s0.fl.immunedToGases = true;
} else {
s0.fl.charmed = s0.charmed;
}
s0.fl.maxhp = 60;
s0.fl.hp = 60;
s0.fl.hpbaroffset = 45;
s0.fl.enemyDeathSound = $f.choose.call(s0,(5/*s_baby_death_1*/),(6/*s_baby_death_2*/),(7/*s_baby_death_3*/));
}
}
});
$EV("o_hardy","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_hardy","Draw_0");
}
});
$EV("o_hardy","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_hardy","Step_0");
$F.check_pushed.call(s0,((s0.image_index >= 3.5) && (s0.image_index < 10)));
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
(s0.squirttimer++);
if ($t(((s0.squirttimer > 180)))) {
s0.attacking = true;
s0.squirttimer = 0;
}
if ($t((((s0.image_index >= 3.5) && (s0.image_index < 10))))) { s0.image_index = 0; }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
s0.hspeed += ((((0 - s0.hspeed)) * 0.2));
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.headsound == 0)))) {
if ($t(((s0.image_index >= 11)))) {
$F.s_play.call(s0,$f.choose.call(s0,(136/*s_stoner_scream1*/),(137/*s_stoner_scream2*/)),0.95,1.1);
s0.headsound = 1;
}
s0.image_speed = $F.sped.call(s0,0.15,false);
s0.hspeed = ($F.sped.call(s0,s0.speedmod,true) * (-(s0.charmed)));
} else {
s0.image_speed = $F.sped.call(s0,s0.speedmod,true);
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod * 10),true))) * (-(s0.charmed)));
if ($t(((s0.image_index >= 13.5)))) { s0.image_index = 11; }
s0.squirttimer += $F.gn.call(s0,1);
if ($t(((s0.squirttimer > 33)))) {
s0.attacking = false;
s0.squirttimer = $f.irandom_range.call(s0,(-(25)),25);
s0.headsound = 0;
}
s0.target = $F.instance_target_forenemy.call(s0,(s0.x + ((10 * (-(s0.charmed))))),(s0.y - 5),(s0.x - ((20 * (-(s0.charmed))))),(s0.y + 5),true,true);
if ($t((((s0.target != (-(4))) && (s0.teleporting <= 0))))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.hit_baby.call(s1,s0.damage,(91/*s_arc_bouncehard*/));
if ($t(((s1.type == 23)))) {
for (const s2 of $with(s1, (s0))) { $F.hit_enemy.call(s2,(s2.damage * 3),(4/*s_baby_hit*/),"hitFace"); }
}
if ($t((s1.canbeseen))) { $F.push_forward.call(s1,(-(45)),true,true); }
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) {
if ($t(((s0.charmed == 1)))) {
$F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/));
} else {
$F.hit_tile.call(s1,0,(4/*s_baby_hit*/));
$F.push_forward.call(s1,(-(45)),true,true);
}
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) {
if ($t((($t(s1.canbepushed) && (s1.teleporting <= 0))))) {
s1.pushed = 1.5;
if ($t(((s1.charmed == (-(1)))))) { s1.pusheddir = 0; } else { s1.pusheddir = 180; }
}
$F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace");
}
}
s0.target = (-(1));
s0.pushed = 0.5;
if ($t(((s0.charmed == (-(1)))))) { s0.pusheddir = 0; } else { s0.pusheddir = 180; }
$F.s_play.call(s0,(91/*s_arc_bouncehard*/),0.85,1.1);
s0.attacking = false;
s0.squirttimer = $f.irandom_range.call(s0,(-(25)),10);
s0.headsound = 0;
}
}
}
}
if ($t(((s0.hp > ((s0.maxhp / 2)))))) { s0.sprite_index = (274/*o_hardy_idle*/); } else { s0.sprite_index = (275/*o_hardy_damaged*/); }
}
});
$EV("o_iceberg","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_iceberg","Create_0");
s0.maxhp = 300;
s0.hp = 300;
s0.image_speed = 0;
s0.image_xscale = $f.choose.call(s0,(-(1)),1);
s0.trappedbaby = $F.randomize_shoottype.call(s0,false);
s0.trappedbabyhp = (-(1));
s0.trappedbabystrong = (-(1));
s0.trappedbabyexcited = (-(1));
s0.trappedbabyxscale = 1;
s0.trappedbabysmart = (-(1));
s0.trappedbabyshoottype = s0.trappedbaby;
s0.trappedbabyspriteindex = (-(1));
s0.trappedbabyimageindex = (-(1));
s0.trappedbabystage = (-(1));
}
});
$EV("o_iceberg","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_iceberg","Step_0");
if ($t(((((s0.hp / s0.maxhp)) > 0.75)))) { s0.image_index = 0; } else { if ($t(((((s0.hp / s0.maxhp)) > 0.5)))) { s0.image_index = 1; } else { if ($t(((((s0.hp / s0.maxhp)) > 0.25)))) { s0.image_index = 2; } else { if ($t(((((s0.hp / s0.maxhp)) > 0)))) { s0.image_index = 3; } else { s0.image_index = 4; } } } }
if ($t(((($oi(15).totalwaves == $G.maxwaves) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 0))))) { $F.hit_tile.call(s0,2000,(-(1))); }
}
});
$EV("o_ladder","Create","0",function(){ const s0 = this;
{
s0.image_speed = 0;
s0.image_alpha = 0;
}
});
$EV("o_ladder","Step","0",function(){ const s0 = this;
{
var bitch = (-(4));
bitch = $f.collision_rectangle.call(s0,s0.x,(s0.y + 10),(s0.x + 45),(s0.y + 35),(81/*o_enemy*/),false,true);
if ($t(((((bitch != (-(4))) && (!($t(bitch.flying)))) && (!($t(bitch.boss))))))) { s0.image_alpha += ((((1 - s0.image_alpha)) * $F.gn.call(s0,0.1))); } else { s0.image_alpha += ((((0 - s0.image_alpha)) * $F.gn.call(s0,0.1))); }
}
});
$EV("o_mega_plum","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_mega_plum","Create_0");
s0.attacking = false;
s0.timer = 50;
s0.state = 0;
s0.attack = false;
s0.spawnTimer = 0;
s0.xx = 563;
s0.yy = ((($B.room_height / 2)) + 40);
s0.image_index = 16;
s0.target = (-(4));
s0.maxhp = 3000;
s0.hp = 3000;
s0.hpbaroffset = 50;
s0.boss = true;
s0.scale = 1.15;
s0.shadowscale = 3.33;
s0.greed = 0;
s0.flying = true;
s0.notShooting = 0;
s0.drawLayer = (288/*plum_mega_layer*/);
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
if ($t((($G.challengeType == 4)))) { s0.notShooting = 10800; }
}
});
$EV("o_mega_plum","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_mega_plum","Draw_0");
}
});
$EV("o_mega_plum","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_mega_plum","Step_0");
$F.check_pushed.call(s0,false);
var roomwidth = 640;
if ($t(((s0.state == (-(1)))))) {
s0.x += ((((((((roomwidth - 99)) + ((s0.attack * 0.25)))) - s0.x)) * 0.01));
s0.y += (((((((($B.room_height / 2)) + 40)) - s0.y)) * 0.01));
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t((((s0.image_index < 28) || (s0.image_index >= 29.5))))) { s0.image_index = 28; }
(s0.timer++);
if ($t(((s0.timer == 1)))) { $F.s_play.call(s0,(129/*s_mulligan1*/),0.75,0.75); }
if ($t(((s0.timer > 60)))) { s0.attack += ((s0.timer - 60)); }
if ($t(((((s0.timer % 9)) == 0)))) {
var ii = (s0.x + (($f.choose.call(s0,(-(1)),1) * $f.random_range.call(s0,22,44))));
var jj = (s0.y - $f.random.call(s0,80));
s0.a = $F.instance_create.call(s0,ii,jj,(105/*explosion*/));
s0.a.sprite_index = (200/*s_explosion_epic*/);
if ($t((((s0.timer > 28) && ($G.challengeType == 0))))) {
s0.coin = $F.drop_coin.call(s0,false);
s0.coin.toBrazil = true;
s0.coin.x = ii;
s0.coin.y = jj;
if ($t(((s0.timer > 100)))) {
s0.coin.value = 5;
s0.coin.sprite_index = (58/*pickup_nickel*/);
s0.coin.pickup_sound = (26/*s_pickup_nickel*/);
}
}
var sc = $f.random_range.call(s0,0.5,1.33);
s0.a.image_xscale = sc;
s0.a.image_yscale = sc;
s0.a.setdepth = (-(10000));
s0.a.image_speed = 0.66;
$F.s_play.call(s0,(160/*s_boss_explosion*/),0.9,1.25);
}
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((!($t(s1.boss)))))) { s1.hp = 0; }
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) { s1.hp = 0; }
for (const s1 of $with(s0, ((80/*o_pickup_card*/)))) { $f.instance_destroy.call(s1); }
if ($t(((s0.timer > 150)))) {
$oi(15).totalwaves = $G.maxwaves;
$f.instance_destroy.call(s0);
}
}
if ($t(((s0.state == 0)))) {
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.x += (((((roomwidth - 77) - s0.x)) * $F.gn.call(s0,0.0025)));
s0.y += ((((((((($B.room_height / 2)) + 40) + s0.attack)) - s0.y)) * $F.gn.call(s0,0.005)));
if ($t((((s0.image_index >= 16.5) && (s0.attack < 1))))) {
if ($t(((s0.attack == (-(1)))))) {
s0.p = $F.instance_create.call(s0,s0.x,s0.y,(108/*prop_spawner*/));
s0.p.chance = 8;
if ($t((($G.challengeType == 4)))) { s0.p.dist = 410; } else { s0.p.dist = 350; }
s0.p.t = 120;
}
s0.attack = 1;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((((s1.charmed == 1) && (!($t(s1.boss)))) && (s1.x > $oi(15).levelBorder))))) {
if ($t((s1.toughtokill))) {
if ($t(((s1.hp > ((s1.maxhp / 2)))))) {
s1.hittimer = 1;
s1.hp -= ((s1.maxhp / 2));
} else {
s1.hp -= 2000;
}
} else {
s1.hp -= 2000;
}
}
}
$G.shake = 6;
$oi(15).winalpha = 1;
$F.s_play.call(s0,$f.choose.call(s0,(146/*s_megaplum_slam1*/),(147/*s_megaplum_slam2*/)),0.85,1.1);
}
if ($t((((s0.attack == 1) && (s0.image_index >= 26))))) {
s0.attack = 2;
$F.s_play.call(s0,(201/*s_switch*/),0.75,1);
}
if ($t(((s0.image_index >= 27.5)))) {
s0.image_index = 0;
s0.state = 1;
s0.attack = 0;
}
}
if ($t((((s0.state == 1) || (s0.state == 6))))) {
if ($t(((s0.state == 1)))) { s0.x += (((((roomwidth - 77) - s0.x)) * $F.gn.call(s0,0.005))); } else { s0.x += (((((roomwidth - 77) - s0.x)) * $F.gn.call(s0,0.1))); }
s0.y += ((((((((($B.room_height / 2)) + 40) + s0.attack)) - s0.y)) * 0.01));
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t(((s0.image_index >= 3.5)))) { s0.image_index = 0; }
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > 275)))) {
s0.xx = (((roomwidth - 77)) + $f.choose.call(s0,(-(40)),0,40));
s0.yy = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(140)),(-(105)),(-(70)),(-(35)),0,40,80));
s0.attack = 0;
s0.timer = 0;
if ($t(((s0.notShooting > 0)))) { s0.notShooting -= $F.gn.call(s0,1); }
if ($t((((($t(((($f.instance_number.call(s0,(23/*o_baby*/)) >= 13) || ($F.charmed_enemies.call(s0,1,0) > 4)))) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 3)) && ($f.random.call(s0,33) < 10)) && (s0.notShooting == 0))))) {
s0.state = 5;
s0.notShooting = 4;
s0.attack = (-(1));
} else { if ($t((($t((($t(((($f.instance_number.call(s0,(68/*o_poop*/)) < 3) && (s0.hp < ((s0.maxhp * 0.66)))))) || ($F.charmed_enemies.call(s0,1,1) > 2)))) && ($f.random.call(s0,20) < 10))))) {
s0.state = 3;
} else { if ($t((((($t(((($f.instance_number.call(s0,(23/*o_baby*/)) >= 9) || ($F.charmed_enemies.call(s0,1,(-(1))) > 3)))) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 3)) && (s0.hp < ((s0.maxhp * 0.66)))) && ($f.random.call(s0,20) < 10))))) {
s0.state = 4;
} else {
s0.state = 2;
s0.yy = (85 + (($F.get_safe_lane.call(s0,$f.irandom.call(s0,5)) * 45)));
s0.timer = $f.random_range.call(s0,0,100);
} } }
}
}
if ($t(((s0.state == 2)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.1)));
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t((((s0.image_index >= 4) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,(144/*s_megaplum_roar*/),1.1,1.33);
}
if ($t((((s0.image_index >= 10) && (s0.attack == 1))))) {
s0.attack = 2;
$F.s_play.call(s0,(145/*s_summon*/),0.9,1.1);
var xRaw = $f.floor.call(s0,(s0.x / 45));
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.a = $F.instance_create.call(s0,(((xRaw * 45)) - 71),(((yRaw * 45)) + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
var summoned = (82/*o_gaper*/);
if ($t(((s0.hp < ((s0.maxhp * 0.66)))))) {
if ($t((($f.random.call(s0,30) < 12)))) { summoned = (82/*o_gaper*/); } else { if ($t(($G.hardmode))) { summoned = $f.choose.call(s0,(85/*o_plum*/),(87/*o_biter*/)); } else { summoned = $f.choose.call(s0,(84/*o_fatty*/),(86/*o_trite*/)); } }
} else { if ($t(((s0.hp < ((s0.maxhp * 0.33)))))) {
if ($t((($f.random.call(s0,30) < 12)))) {
if ($t(($G.hardmode))) { summoned = (85/*o_plum*/); } else { summoned = $f.choose.call(s0,(92/*o_squirt*/),(102/*o_mrShy*/)); }
} else { if ($t((($f.random.call(s0,30) < 10)))) {
summoned = (91/*o_mulliboom*/);
} else { if ($t((($t($G.hardmode) || ($G.challengeType == 4))))) {
summoned = (88/*o_hardhead*/);
} else {
summoned = $f.choose.call(s0,(84/*o_fatty*/),(102/*o_mrShy*/));
} } }
} }
s0.gap = $F.instance_create.call(s0,(((xRaw * 45)) - 71),(((yRaw * 45)) + 40),summoned);
}
if ($t(((s0.image_index >= 15.5)))) {
s0.image_index = 0;
s0.state = 1;
s0.attack = $f.choose.call(s0,(-(45)),0,45);
}
}
if ($t(((s0.state == 3)))) {
s0.attack += 1;
s0.x += ((s0.attack * 0.25));
if ($t(((s0.attack > 90)))) {
s0.image_index = 16;
s0.state = 0;
s0.attack = (-(1));
s0.x = (roomwidth - 77);
s0.y = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(100)),(-(50)),50));
}
}
if ($t(((s0.state == 4)))) {
if ($t(((s0.timer <= 225)))) {
s0.x += ((((((((roomwidth - 77)) + ((s0.attack * 0.25)))) - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += ((((((80 + s0.timer)) - s0.y)) * $F.gn.call(s0,0.1)));
}
if ($t((((s0.timer > 285) && (s0.timer <= 420))))) {
s0.x += ((((((((roomwidth - 77)) + ((s0.attack * 0.25)))) - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += (((((((($B.room_height / 2)) + 40)) - s0.y)) * $F.gn.call(s0,0.1)));
}
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.image_index < 30)))) { s0.image_index = 30; }
if ($t((((s0.image_index >= 33) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,(148/*s_megaplum_think*/),0.9,1.1);
$F.s_play.call(s0,(150/*s_megaplum_magic*/),0.9,1.1);
}
if ($t((((s0.image_index >= 37.5) && (s0.attack < 2))))) { s0.image_index = 34; }
for (s0.i = 1; (s0.i < 5); (s0.i++)) {
if ($t((((((s0.image_index >= 34) && (s0.image_index <= 37)) && (s0.x < roomwidth)) && $t((((s0.timer >= ((s0.i * 50))) && (s0.spawnTimer == ((s0.i - 1)))))))))) {
$F.s_play.call(s0,(145/*s_summon*/),0.9,1.1);
var xRaw = $f.floor.call(s0,(s0.x / 45));
var yRaw = (45 + ((45 * $f.choose.call(s0,0,1,2,3,4,5))));
s0.a = $F.instance_create.call(s0,(((xRaw * 45)) - 71),(yRaw + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.gap = $F.instance_create.call(s0,(((xRaw * 45)) - 71),(yRaw + 40),(82/*o_gaper*/));
s0.gap.speedmod = $f.random_range.call(s0,0.2,0.275);
(s0.spawnTimer++);
}
}
if ($t((($t((((s0.timer > 225) && (s0.timer <= 285)))) && (s0.x < ((roomwidth + 200))))))) { s0.x += ((((s0.timer - 225)) * 0.25)); }
if ($t((($t((((s0.timer > 420) && (s0.timer <= 480)))) && (s0.x < ((roomwidth + 200))))))) { s0.x += ((((s0.timer - 420)) * 0.25)); }
if ($t(((s0.timer > 285)))) {
if ($t(((s0.attack == 1)))) { s0.attack = 2; }
if ($t(((s0.image_index < 38)))) { s0.image_index = 38; }
if ($t(((s0.image_index >= 45.5)))) { s0.image_index = 44; }
if ($t((((s0.image_index >= 43.5) && (s0.attack == 2))))) {
s0.attack = 3;
$F.s_play.call(s0,(149/*s_megaplum_scream*/),0.9,1);
$G.shake = 6;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((((!($t(s1.boss))) && (!($t(s1.speedUpByPlum)))) && (s1.charmed == (-(1))))))) {
s1.speedUpByPlum = true;
s1.speedmod *= 2.33;
s1.hittimer = 2;
if ($t(((s1.hspeed != 0)))) {
s1.pusheddir = 180;
s1.pushed = 0.66;
}
}
}
for (const s1 of $with(s0, ((69/*o_sorbet*/)))) { s1.hp = 0; }
for (const s1 of $with(s0, ((70/*o_iceberg*/)))) { s1.hp = 0; }
}
if ($t(((s0.timer > 480)))) {
s0.image_index = 16;
s0.spawnTimer = 0;
s0.state = 0;
s0.attack = 0;
s0.timer = 0;
s0.x = (roomwidth - 77);
s0.y = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(100)),(-(50)),50));
}
}
}
if ($t(((s0.state == 5)))) {
var shots = 3;
if ($t(($G.hardmode))) { shots = 5; }
if ($t(((s0.attack < shots)))) {
if ($t(((s0.pushed == 0)))) {
s0.x += (((((roomwidth - 77) - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += (((((((($B.room_height / 2)) + 40)) - s0.y)) * $F.gn.call(s0,0.1)));
}
if ($t(((s0.timer > 60)))) { s0.timer = 60; }
} else { if ($t(((s0.timer > 90)))) {
if ($t(((s0.x < ((roomwidth + 150)))))) { s0.x += ((((s0.timer - 90)) * 0.25)); }
if ($t(((s0.timer > 150)))) {
s0.image_index = 0;
s0.state = 6;
s0.attack = $f.choose.call(s0,(-(45)),0,45);
s0.timer = 100;
}
} }
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.image_index < 46)))) { s0.image_index = 46; }
if ($t((((s0.image_index >= 48) && (s0.attack == (-(1))))))) {
$F.s_play.call(s0,(152/*s_megaplum_reload*/),0.85,1);
s0.attack = 0;
}
if ($t((((s0.image_index >= 53.5) && $t((((s0.timer < 60) || (s0.timer > 80)))))))) { s0.image_index = 50; }
if ($t((((s0.timer >= 60) && (s0.timer < 80))))) {
if ($t((((s0.image_index < 54) || (s0.image_index >= 57.5))))) {
s0.attack += 1;
if ($t((((s0.attack > shots) || (!($t($F.instance_target_forenemy.call(s0,180,45,roomwidth,($B.room_height - 45),false,false)))))))) {
s0.image_index = 50;
} else {
s0.image_index = 54;
$F.s_play.call(s0,(151/*s_megaplum_pistol*/),0.9,1.1);
s0.pushed = 0.25;
var target = $F.instance_target_forenemy.call(s0,180,45,roomwidth,($B.room_height - 45),false,false);
if ($t(((target != (-(4)))))) {
for (const s1 of $with(s0, (target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) { $F.hit_baby.call(s1,2000,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,2000,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,2000,(4/*s_baby_hit*/),"hitAnyways"); }
}
}
}
}
}
}
}
});
$EV("o_message","Create","0",function(){ const s0 = this;
{
s0.sc = 2;
s0.alpha = 0;
s0.timer = 0;
s0.image_speed = 0;
s0.final = false;
}
});
$EV("o_message","Destroy","0",function(){ const s0 = this;
{
if ($t((s0.final))) {
s0.f = $F.instance_create.call(s0,s0.x,s0.y,(113/*o_message*/));
s0.f.image_index = 1;
$F.s_play.call(s0,(199/*s_finalwave*/),1,1);
}
}
});
$EV("o_message","Draw","0",function(){ const s0 = this;
{
var c = 0;
$f.draw_sprite_ext.call(s0,(24/*ui_wave_huge*/),s0.image_index,($B.room_width / 2),($B.room_height / 2),s0.sc,s0.sc,0,(16777215),s0.alpha);
}
});
$EV("o_message","Step","0",function(){ const s0 = this;
{
(s0.timer++);
if ($t(((s0.timer < 20)))) {
s0.sc -= 0.05;
s0.alpha += 0.05;
}
if ($t(((s0.timer > 100)))) {
s0.alpha -= 0.025;
if ($t(((s0.alpha <= 0)))) { $f.instance_destroy.call(s0); }
}
}
});
$EV("o_middle_horn","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_middle_horn","Create_0");
s0.attacking = false;
s0.timer = 0;
s0.state = 0;
s0.attack = false;
s0.moveTimer = 0;
s0.myTileToPush = (-(4));
s0.xx = 520;
s0.yy = ($B.room_height / 2);
s0.image_speed = 0;
s0.laserframe = 0;
s0.target = (-(4));
s0.maxhp = 2500;
s0.hp = 2500;
s0.hpbaroffset = 50;
s0.boss = true;
s0.scale = 1.15;
s0.shadowscale = 0;
s0.greed = 0;
s0.flying = true;
s0.notShooting = 0;
s0.drawLayer = (294/*middle_horn_layer*/);
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_middle_horn","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_middle_horn","Draw_0");
if ($t(((((s0.state == 6) && (s0.timer >= 60)) && (s0.timer < 130))))) {
var xx = (s0.x + 96);
var yy = (s0.y - 33);
var thick = 1;
if ($t(((s0.timer < 70)))) { thick = (1 + ((((70 - s0.timer)) / 30))); }
if ($t(((s0.timer > 120)))) { thick = (1 - ((((s0.timer - 120)) / 10))); }
var ang = (174 + ((s0.attack * 0.5)));
for (s0.i = 0; (s0.i < 896); s0.i += 128) {
var sprite = (296/*middle_horn_laser*/);
if ($t(((s0.i == 0)))) { sprite = (297/*middle_horn_laser_start*/); }
$f.draw_sprite_ext.call(s0,sprite,s0.laserframe,(xx + $f.lengthdir_x.call(s0,s0.i,ang)),(yy + $f.lengthdir_y.call(s0,s0.i,ang)),1,(1.3 * thick),ang,$f.make_colour_rgb.call(s0,132,190,250),1);
}
}
}
});
$EV("o_middle_horn","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_middle_horn","Step_0");
s0.y = $f.clamp.call(s0,s0.y,45,($B.room_height - 45));
var roomwidth = 640;
$F.check_pushed.call(s0,false);
if ($t((((s0.shadowscale == 0) && (s0.image_index > 15))))) { s0.shadowscale = 1.66; }
if ($t(((s0.state == (-(1)))))) {
if ($t(((s0.timer >= 180)))) {
s0.image_index = 36;
s0.image_speed = 0;
$oi(15).totalwaves = $G.maxwaves;
} else {
s0.x += (((((roomwidth - 70) - s0.x)) * 0.01));
s0.y += (((((((($B.room_height / 2)) + 40)) - s0.y)) * 0.01));
}
s0.speed = 0;
if ($t(((s0.timer == 5)))) { $F.s_play.call(s0,(167/*s_middlehorn_mad*/),1,1); }
(s0.timer++);
if ($t(((s0.timer < 150)))) {
s0.image_speed = $F.sped.call(s0,(0.1 + ((s0.timer * 0.002))),true);
if ($t(((((s0.timer % 9)) == 0)))) {
var ii = (s0.x + (($f.choose.call(s0,(-(1)),1) * $f.random_range.call(s0,12,25))));
var jj = (s0.y - $f.random.call(s0,70));
s0.a = $F.instance_create.call(s0,ii,jj,(105/*explosion*/));
s0.a.sprite_index = (200/*s_explosion_epic*/);
if ($t((((s0.timer > 28) && ($G.challengeType == 0))))) {
s0.coin = $F.drop_coin.call(s0,false);
s0.coin.toBrazil = true;
s0.coin.x = ii;
s0.coin.y = jj;
if ($t(((s0.timer > 100)))) {
s0.coin.value = 5;
s0.coin.sprite_index = (58/*pickup_nickel*/);
s0.coin.pickup_sound = (26/*s_pickup_nickel*/);
}
}
var sc = $f.random_range.call(s0,0.5,1.33);
s0.a.image_xscale = sc;
s0.a.image_yscale = sc;
s0.a.setdepth = (-(10000));
s0.a.image_speed = 0.66;
$F.s_play.call(s0,(160/*s_boss_explosion*/),0.9,1.25);
}
if ($t((((s0.image_index < 34) || (s0.image_index >= 35.5))))) { s0.image_index = 34; }
} else { if ($t(((s0.timer <= 180)))) {
s0.image_speed = $F.sped.call(s0,0.4,true);
if ($t(((s0.attack == 0)))) {
s0.attack = 1;
$G.shake = 6;
$F.s_play.call(s0,(166/*s_middlehorn_ragequit*/),1,1);
}
if ($t((((s0.image_index < 47) || (s0.image_index >= 48.5))))) { s0.image_index = 47; }
} }
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((!($t(s1.boss)))))) { s1.hp = 0; }
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) { s1.hp = 0; }
for (const s1 of $with(s0, ((80/*o_pickup_card*/)))) { $f.instance_destroy.call(s1); }
}
if ($t(((s0.state == 0)))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > 90)))) { s0.image_speed = $F.sped.call(s0,0.195,true); }
if ($t((((s0.attack == 0) && (s0.image_index >= 1.5))))) {
s0.attack = 1;
$F.s_play.call(s0,(165/*s_middlehorn_portal*/),1,1);
}
if ($t((((s0.attack == 1) && (s0.image_index >= 15))))) {
$G.shake = 6;
s0.attack = 2;
$F.s_play.call(s0,(164/*s_middlehorn_scream*/),1,1);
}
if ($t(((s0.image_index >= 21.5)))) {
s0.image_index = 21;
s0.state = 1;
s0.attack = 0;
}
}
if ($t(((s0.state == 1)))) {
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t((((s0.image_index < 21) || (s0.image_index >= 26.5))))) { s0.image_index = 21; }
s0.moveTimer += $F.gn.call(s0,1);
if ($t(((s0.moveTimer >= 30)))) {
s0.yy = $f.random_range.call(s0,($B.room_height / 4),($B.room_height - (($B.room_height / 4))));
s0.xx = $f.random_range.call(s0,(roomwidth - 150),(roomwidth - 80));
s0.moveTimer = 0;
}
$f.motion_add.call(s0,$f.point_direction.call(s0,s0.x,s0.y,s0.xx,s0.yy),0.05);
if ($t(((s0.speed > 1.8)))) { s0.speed = 1.8; }
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > 325)))) {
s0.xx = (((roomwidth - 77)) + $f.choose.call(s0,(-(40)),0,40));
s0.yy = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(95)),(-(70)),(-(35)),0,40));
if ($t(((s0.notShooting > 0)))) { s0.notShooting -= 1; }
if ($t(($f.collision_rectangle.call(s0,202,45,247,($B.room_height - 45),(67/*o_tile*/),false,true)))) {
s0.state = 4;
} else { if ($t((((($f.instance_number.call(s0,(23/*o_baby*/)) >= 10) && ($f.random.call(s0,33) < 11)) && (s0.notShooting == 0))))) {
s0.state = 6;
s0.notShooting = 4;
s0.yy = (((($B.room_height / 2)) + 38) + $f.choose.call(s0,(-(95)),(-(50)),(-(5)),40,85));
} else { if ($t(((($t($f.collision_rectangle.call(s0,247,45,292,($B.room_height - 45),(23/*o_baby*/),false,true)) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 3)) && ($f.random.call(s0,20) < 8))))) {
s0.state = 3;
} else { if ($t(((($f.random.call(s0,20) < 7) && (s0.hp < ((s0.maxhp * 0.66))))))) {
s0.state = 5;
} else {
s0.state = 2;
s0.yy = (85 + (($F.get_safe_lane.call(s0,$f.irandom.call(s0,5)) * 45)));
} } } }
s0.timer = 0;
s0.attack = 0;
}
}
if ($t(((s0.state == 2)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.125)));
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.125)));
s0.image_speed = $F.sped.call(s0,0.125,true);
if ($t(((s0.image_index < 27)))) { s0.image_index = 27; }
if ($t((((s0.image_index >= 27) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,$f.choose.call(s0,(170/*s_middlehorn_growl1*/),(171/*s_middlehorn_growl2*/)),1.1,1.33);
}
if ($t((((s0.image_index >= 30) && (s0.attack == 1))))) {
s0.attack = 2;
$F.s_play.call(s0,(145/*s_summon*/),0.9,1.1);
var xRaw = $f.floor.call(s0,(s0.x / 45));
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.a = $F.instance_create.call(s0,(((xRaw * 45)) - 40),(((yRaw * 45)) + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
var summoned = (82/*o_gaper*/);
if ($t(((s0.hp < ((s0.maxhp * 0.66)))))) {
if ($t((($f.random.call(s0,30) < 12)))) { summoned = (82/*o_gaper*/); } else { summoned = $f.choose.call(s0,(82/*o_gaper*/),(84/*o_fatty*/)); }
} else { if ($t(((s0.hp < ((s0.maxhp * 0.33)))))) {
if ($t((($f.random.call(s0,30) < 12)))) { summoned = (102/*o_mrShy*/); } else { if ($t((($f.random.call(s0,30) < 10)))) { summoned = (91/*o_mulliboom*/); } else { summoned = (84/*o_fatty*/); } }
} }
s0.sm = $F.instance_create.call(s0,(((xRaw * 45)) - 40),(((yRaw * 45)) + 40),summoned);
s0.sm.pushed = 1;
s0.sm.pusheddir = 180;
}
if ($t(((s0.image_index >= 33.5)))) {
s0.image_index = 21;
s0.state = 1;
s0.attack = 0;
s0.timer = $f.random_range.call(s0,0,100);
}
}
if ($t(((s0.state == 3)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.033)));
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.033)));
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 40)))) {
if ($t((((s0.image_index < 37) || (s0.image_index >= 38.5))))) { s0.image_index = 37; }
if ($t((((s0.image_index >= 37) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,$f.choose.call(s0,(170/*s_middlehorn_growl1*/),(171/*s_middlehorn_growl2*/)),1.1,1.33);
}
} else { if ($t(((s0.timer < 70)))) {
if ($t((((s0.image_index < 39) || (s0.image_index >= 40.5))))) { s0.image_index = 39; }
if ($t(((s0.attack == 1)))) {
s0.attack = 2;
var target = $F.instance_target_forenemy.call(s0,225,45,roomwidth,($B.room_height - 45),false,true);
if ($t(((target != (-(4)))))) {
$F.s_play.call(s0,(142/*s_freezer_shot*/),1.1,1.2);
var dir = $f.point_direction.call(s0,s0.x,(s0.y - 20),target.x,(target.y - 20));
s0.st = $F.shoot_tear.call(s0,dir,dir,7,s0.damage,2,(-(22)));
s0.st.friendly = false;
s0.st.frozenPower = 180;
}
}
} else { if ($t(((s0.image_index >= 41.5)))) {
s0.image_index = 21;
s0.state = 1;
s0.attack = 0;
s0.timer = 100;
} } }
}
if ($t(((s0.state == 4)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.033)));
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.033)));
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.timer += 1;
if ($t(((s0.timer < 50)))) {
if ($t((((s0.image_index < 42) || (s0.image_index >= 43.5))))) { s0.image_index = 42; }
if ($t((((s0.image_index >= 37) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,$f.choose.call(s0,(170/*s_middlehorn_growl1*/),(171/*s_middlehorn_growl2*/)),1.1,1.33);
}
} else { if ($t(((s0.timer < 100)))) {
if ($t((((s0.image_index < 39) || (s0.image_index >= 40.5))))) { s0.image_index = 39; }
if ($t(((s0.attack == 1)))) {
s0.attack = 2;
s0.myTileToPush = $F.instance_target.call(s0,s0.x,s0.y,202,45,247,($B.room_height - 45),(67/*o_tile*/),2,true,false,s0.id);
if ($t(((s0.myTileToPush != (-(4)))))) {
$F.s_play.call(s0,(168/*s_middlehorn_chain*/),1,1);
$oi(15).winalpha = 1;
s0.myTileToPush.hittimer = 2;
}
}
} else { if ($t(((s0.timer < 125)))) {
if ($t((((s0.image_index < 42) || (s0.image_index >= 42.5))))) { s0.image_index = 42; }
if ($t((((s0.myTileToPush != (-(4))) && (s0.timer == 101))))) {
$F.s_play.call(s0,(169/*s_middlehorn_chain2*/),1,1);
$F.s_play.call(s0,(164/*s_middlehorn_scream*/),1.1,1.1);
for (const s1 of $with(s0, (s0.myTileToPush))) { $F.push_forward.call(s1,45,true,true); }
}
} else {
s0.image_index = 21;
s0.state = 1;
s0.attack = 0;
s0.timer = 125;
} } }
}
if ($t(((s0.state == 5)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.033)));
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.033)));
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 40)))) {
if ($t((((s0.image_index < 45) || (s0.image_index >= 46.5))))) { s0.image_index = 45; }
if ($t((((s0.image_index >= 45) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,(172/*s_middlehorn_inhale*/),1,1.1);
}
} else { if ($t(((s0.timer < 80)))) {
if ($t((((s0.image_index < 47) || (s0.image_index >= 48.5))))) { s0.image_index = 47; }
if ($t(((s0.attack == 1)))) {
s0.attack = 2;
$F.s_play.call(s0,(145/*s_summon*/),0.9,1.1);
$F.s_play.call(s0,(173/*s_middlehorn_cough*/),0.95,1.05);
var xRaw = $f.floor.call(s0,(s0.x / 45));
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.a = $F.instance_create.call(s0,(((xRaw * 45)) - 25),(((yRaw * 45)) + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
var summoned = (83/*o_fly*/);
if ($t(((($f.instance_number.call(s0,(95/*o_freezer*/)) < 2) && (s0.hp < ((s0.maxhp * 0.5))))))) { summoned = (95/*o_freezer*/); }
s0.fl = $F.instance_create.call(s0,(((xRaw * 45)) - 25),(((yRaw * 45)) + 40),summoned);
if ($t(((summoned == (83/*o_fly*/))))) {
s0.fl.sprite_index = (219/*fly_quad*/);
s0.fl.damage = 40;
}
s0.fl.pushed = 1;
s0.fl.pusheddir = 180;
}
} else {
s0.image_index = 21;
s0.state = 1;
s0.attack = 0;
s0.timer = $f.random_range.call(s0,0,100);
} }
}
if ($t(((s0.state == 6)))) {
if ($t(((s0.attack < 2)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.133)));
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.133)));
}
s0.image_speed = $F.sped.call(s0,0.133,true);
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.laserframe < 4)))) { s0.laserframe += 0.5; } else { s0.laserframe = 0; }
if ($t(((s0.timer < 60)))) {
if ($t((((s0.image_index < 45) || (s0.image_index >= 46.5))))) { s0.image_index = 45; }
if ($t((((s0.image_index >= 45) && (s0.attack == 0))))) {
s0.attack = 1;
$F.s_play.call(s0,(172/*s_middlehorn_inhale*/),1,1.1);
$F.s_play.call(s0,(175/*s_middlehorn_lasercharge*/),1,1.1);
}
} else { if ($t(((s0.timer < 130)))) {
if ($t((((s0.image_index < 47) || (s0.image_index >= 48.5))))) { s0.image_index = 47; }
if ($t(((s0.attack < 2)))) {
$oi(15).winalpha = 1;
$G.shake = 6;
s0.pushed = 1;
s0.attack = 2;
$F.s_play.call(s0,(174/*s_middlehorn_laser*/),0.95,1.05);
for (var ii = 0; (ii < $f.instance_number.call(s0,(23/*o_baby*/))); ii += 1) {
var o = $f.instance_find.call(s0,(23/*o_baby*/),ii);
if ($t(($f.collision_rectangle.call(s0,90,(s0.y - 64),s0.x,(s0.y - 4),o,false,true)))) {
o.bloodtype = (173/*s_blood_frozen*/);
o.explosiontype = (167/*blood_mini_frozen*/);
for (const s1 of $with(s0, (o))) { $F.hit_baby.call(s1,2000,(8/*s_baby_poof*/)); }
}
}
for (var ii = 0; (ii < $f.instance_number.call(s0,(81/*o_enemy*/))); ii += 1) {
var o = $f.instance_find.call(s0,(81/*o_enemy*/),ii);
if ($t(($f.collision_rectangle.call(s0,90,(s0.y - 64),s0.x,(s0.y - 4),o,false,true)))) {
if ($t(((!($t(s0.immunedToFrozen)))))) {
if ($t(((!($t(s0.flying)))))) { s0.frozen = 12; } else { s0.frozen = 6; }
s0.hittimer = 1;
}
}
}
} else {
s0.attack += ((((12 - s0.attack)) * 0.1));
}
} else {
s0.image_index = 21;
s0.state = 1;
s0.attack = 0;
s0.timer = $f.random_range.call(s0,0,100);
} }
}
}
});
$EV("o_moms_hand","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_moms_hand","Create_0");
s0.attacking = 0;
s0.target = (-(4));
s0.maxhp = 160;
s0.hp = 160;
s0.hpbaroffset = 66;
s0.scale = 1.05;
s0.shadowscale = 1.05;
s0.immunedToWebs = true;
s0.immunedToFrozen = true;
s0.immunedToGases = true;
s0.canBeChampion = false;
s0.canbepushed = false;
s0.toughtopush = true;
s0.greed = 3;
s0.damage = 0;
s0.drawLayer = (286/*o_moms_hand_layer*/);
s0.comingthroughlastframe = 11.5;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.bringsEnemies = false;
s0.bringsWho = (82/*o_gaper*/);
s0.img = 0;
}
});
$EV("o_moms_hand","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_moms_hand","Step_0");
if ($t(((s0.target != (-(4)))))) { s0.depth = (s0.target.depth - 10); } else { s0.depth = ($B.room_height - s0.y); }
if ($t((((s0.hp > 0) && (!($t(s0.comingthrough))))))) {
s0.image_speed = $F.sped.call(s0,0.3,true);
if ($t((((s0.attacking == 0) && (s0.img >= 4))))) {
$F.s_play.call(s0,(103/*s_tear_tornado_hit*/),0.8,1);
s0.attacking = 1;
}
if ($t((((s0.attacking >= 1) && (s0.attacking < ((((180 - ((s0.bringsEnemies * 150)))) + 1))))))) {
s0.attacking += $F.gn.call(s0,1);
if ($t(((s0.img >= 7.5)))) { s0.img = 4; }
}
if ($t((((s0.attacking >= ((180 - ((s0.bringsEnemies * 150))))) && $t(s0.canbeseen))))) {
s0.canbeseen = false;
if ($t((s0.bringsEnemies))) {
if ($t((s0.charmed))) {
var randType = $f.choose.call(s0,(88/*o_hardhead*/),(96/*o_hardy*/),(93/*o_stoner*/));
for (const s1 of $with(s0, ($F.instance_create.call(s0,s0.x,s0.y,randType)))) {
s1.charmed = true;
if ($t(((randType == (88/*o_hardhead*/))))) {
s1.maxhp = 450;
s1.hp = 450;
}
}
$F.s_play.call(s0,(201/*s_switch*/),1.1,1.25);
} else {
$F.s_play.call(s0,(12/*s_baby_summon*/),0.9,1.05);
if ($t(($f.object_exists.call(s0,s0.bringsWho)))) { $F.instance_create.call(s0,s0.x,s0.y,s0.bringsWho); }
}
} else {
var baby = $f.collision_rectangle.call(s0,(s0.x - 5),(s0.y - 5),(s0.x + 5),(s0.y + 5),(23/*o_baby*/),false,true);
if ($t(((baby != (-(4)))))) { s0.target = baby.id; }
if ($t(((baby == (-(4)))))) { s0.target = (-(4)); }
if ($t(((s0.target != (-(4)))))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t(((s1.shadowDefense > 0)))) {
s1.shadowDefense = 0;
} else {
s1.packed = true;
$f.instance_destroy.call(s1);
}
}
$F.s_play.call(s0,(201/*s_switch*/),0.8,1);
}
}
}
if ($t(((s0.attacking > 180)))) {
if ($t(((s0.img < 8)))) { s0.img = 8; }
}
if ($t(((s0.img >= 11.5)))) { $f.instance_destroy.call(s0); }
}
s0.image_index = s0.img;
s0.img += s0.image_speed;
}
});
$EV("o_mrShy","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_mrShy","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 200;
s0.hp = 200;
s0.hpbaroffset = 58;
s0.speedmod = $f.random_range.call(s0,0.175,0.32);
s0.scale = 1.1;
s0.shadowscale = 1.1;
s0.faceArmor = 600;
s0.faceArmorStun = 0;
s0.faceArmorGrunt = false;
s0.alertBoop = 0;
s0.greed = 3;
s0.drawLayer = (240/*o_mrShy_layer*/);
s0.explodedsprite = (249/*mulliboom_exploded*/);
s0.comingthroughlastframe = 9.5;
s0.damage = 30;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_mrShy","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_mrShy","Draw_0");
if ($t(((s0.faceArmor > 0)))) {
var mid = (241/*o_mrShy_mask*/);
if ($t(((s0.faceArmor < 200)))) { mid = (243/*o_mrShy_mask3*/); } else { if ($t(((s0.faceArmor < 400)))) { mid = (242/*o_mrShy_mask2*/); } }
$f.draw_sprite_ext.call(s0,mid,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,1);
$F.d3d_set_fog.call(s0,true,$f.make_color_rgb.call(s0,220,230,255),0,0);
$f.draw_sprite_ext.call(s0,mid,s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,(16777215),s0.armortimer);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
if ($t(((s0.attacking == 2)))) { $f.draw_sprite_ext.call(s0,(244/*o_mrShy_alert*/),0,s0.x,s0.y,(1 + ((s0.alertBoop * 0.5))),(1 - s0.alertBoop),s0.image_angle,s0.image_blend,1); }
}
});
$EV("o_mrShy","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_mrShy","Step_0");
if ($t(((s0.alertBoop > 0)))) { s0.alertBoop -= 0.01; }
$F.check_pushed.call(s0,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((s0.attacking == 0)))) {
if ($t(((s0.image_index >= 9.5)))) { s0.image_index = 0; }
var s = (1 + ((((s0.faceArmor <= 0)) * 1.5)));
if ($t((($t((((s0.image_index >= 5) && (s0.image_index <= 7)))) || (s0.image_index < 1.5))))) {
s0.hspeed = (((-($F.sped.call(s0,(((s0.speedmod / 3)) * s),true))) * (-(s0.charmed))) * s0.image_xscale);
s0.image_speed = $F.sped.call(s0,(((s0.speedmod / 3)) * s),true);
} else {
s0.hspeed = (((-($F.sped.call(s0,(s0.speedmod * s),true))) * (-(s0.charmed))) * s0.image_xscale);
s0.image_speed = $F.sped.call(s0,(((s0.speedmod / 2)) * s),true);
}
if ($t(((((s0.charmed == (-(1))) && (s0.faceArmor <= 0)) && (s0.faceArmorStun > 10))))) {
s0.image_xscale = (-(1));
s0.draw_evil_eye = false;
} else {
s0.image_xscale = 1;
s0.draw_evil_eye = true;
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t(((s0.attacking == 1)))) {
s0.hspeed *= 0.9;
s0.image_speed = $F.sped.call(s0,0.08,false);
if ($t(((s0.image_index >= 13.5)))) { s0.image_index = 10; }
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((35 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) {
s0.target = (-(4));
s0.attacking = 0;
}
}
if ($t(((s0.attacking == 2)))) {
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.08,false);
if ($t(((s0.image_index >= 13.5)))) { s0.image_index = 10; }
s0.target = (-(4));
if ($t(((s0.faceArmorStun < 60)))) { s0.faceArmorStun += $F.gn.call(s0,1); } else { s0.attacking = 0; }
if ($t(((!($t(s0.faceArmorGrunt)))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (245/*o_mrShy_maskDrop*/);
s0.a.image_speed = $F.gn.call(s0,0.33);
s0.a.image_xscale = (s0.scale * (-(s0.charmed)));
s0.a.image_yscale = s0.scale;
s0.a.depth = 800;
s0.a.explodedenemy = true;
s0.a.direction = $f.random_range.call(s0,330,360);
s0.a.speed = 1.66;
$F.s_play.call(s0,(70/*s_NotchedAxe_broken*/),0.8,1);
$F.s_play.call(s0,$f.choose.call(s0,(129/*s_mulligan1*/),(130/*s_mulligan2*/)),0.8,1);
s0.alertBoop = 0.1;
s0.faceArmorGrunt = true;
}
}
}
if ($t(((((s0.faceArmor <= 0) && (s0.faceArmorStun < 60)) && (s0.attacking < 2))))) { s0.attacking = 2; }
if ($t(((((s0.x > (($B.room_width + 90))) && (s0.charmed == (-(1)))) && (s0.faceArmor <= 0))))) { $f.instance_destroy.call(s0); }
if ($t((((s0.target != (-(4))) && (s0.attacking == 0))))) {
s0.attacking = 1;
} else {
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((35 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t(((((((baby != (-(4))) && (s0.x < (($B.room_width - 25)))) && (s0.faceArmor > 0)) && (s0.attacking == 0)) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_mulliboom","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_mulliboom","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 250;
s0.hp = 250;
s0.hpbaroffset = 48;
s0.speedmod = $f.random_range.call(s0,0.33,0.475);
s0.scale = 1.1;
s0.shadowscale = 1.1;
s0.drawLayer = (251/*o_mulliboom_layer*/);
s0.explodedsprite = (249/*mulliboom_exploded*/);
s0.comingthroughlastframe = 11.5;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.greed = 3;
s0.damage = 10;
s0.defused = false;
s0.exploding = 0;
$F.s_play.call(s0,$f.choose.call(s0,(129/*s_mulligan1*/),(130/*s_mulligan2*/)),0.8,1);
}
});
$EV("o_mulliboom","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_mulliboom","Draw_0");
if ($t(((!($t(s0.defused)))))) { $f.draw_sprite_ext.call(s0,(250/*mulliboom_fuse*/),s0.image_index,s0.x,s0.y,((s0.image_xscale * s0.scale) * (-(s0.charmed))),(s0.image_yscale * s0.scale),s0.image_angle,s0.image_blend,1); }
}
});
$EV("o_mulliboom","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_mulliboom","Step_0");
$F.check_pushed.call(s0,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 9.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 5) && (s0.image_index <= 7)))) || (s0.image_index < 1.5))))) {
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod / 3),true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 3),true);
} else {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 10)))) { s0.image_index = 10; }
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.2,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 12)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) { $F.hit_baby.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/))); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/))); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/)),"hitAnyways"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((15 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t(((s0.exploding >= 1)))) {
s0.image_speed = 0;
s0.hspeed = 0;
(s0.exploding++);
if ($t((s0.defused))) { s0.exploding = 0; }
if ($t(((((s0.exploding % 6)) == 0)))) {
s0.hittimer = 0.6;
$F.s_play.call(s0,(193/*s_beep*/),1.33,1.33);
}
if ($t(((s0.exploding > 30)))) {
if ($t(((s0.charmed == (-(1)))))) { $F.instance_explode.call(s0,true,false,true,false,(30/*s_boom*/)); } else { $F.instance_explode.call(s0,false,true,true,false,(30/*s_boom*/)); }
$f.instance_destroy.call(s0);
}
}
if ($t(((s0.target != (-(4)))))) {
if ($t((s0.defused))) {
s0.attacking = true;
} else {
s0.attacking = false;
if ($t(((s0.exploding < 1)))) {
$F.s_play.call(s0,$f.choose.call(s0,(129/*s_mulligan1*/),(130/*s_mulligan2*/)),1,1.2);
s0.exploding = 1;
}
}
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((15 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
if ($t((((s0.frozen > 0) && (!($t(s0.defused))))))) {
$F.s_play.call(s0,$f.choose.call(s0,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.8,1.1);
s0.defused = true;
$F.checkAchievement.call(s0,31,true,false);
}
}
});
$EV("o_networking","Alarm","0",function(){ const s0 = this;
{
$f.show_debug_message.call(s0,"let the massacre start");
}
});
$EV("o_networking","CleanUp","0",function(){ const s0 = this;
{
$f.network_destroy.call(s0,s0.socket);
}
});
$EV("o_networking","Create","0",function(){ const s0 = this;
{
s0.index = (-(1));
s0.socket = (-(1));
s0.connecting = 0;
s0.connectedsocket = (-(1));
s0.ipprompt = (-(1));
s0.depth = (-(11111));
s0.scroll = 0;
s0.scroll2 = 0;
$f.show_debug_message.call(s0,(1));
s0.sendbuffer = $f.buffer_create.call(s0,1,(1),1);
s0.make_packet = $bind(s0, function(arg0,arg1 = undefined){ const s0 = this;
{
var buff = s0.sendbuffer;
$f.buffer_seek.call(s0,buff,(0),0);
if ($t(((!($t(arg1)))))) {
for (var i = 0; (i < $f.array_length.call(s0,arg0)); (i++)) { $f.buffer_write.call(s0,buff,arg0[i][0],arg0[i][1]); }
} else {
$f.buffer_write.call(s0,buff,arg0,arg1);
}
return buff;
}
});
s0.send_packet = $bind(s0, function(arg0){ const s0 = this;
{
$f.network_send_packet.call(s0,($t($G.is_host) ? s0.connectedsocket : s0.socket),arg0,$f.buffer_get_size.call(s0,arg0));
}
});
s0.fancy_text = $bind(s0, function(arg0,arg1 = 16777215){ const s0 = this;
{
s0.fancymessage = arg0;
s0.fancyalpha = 9;
s0.fancycolor = arg1;
}
});
s0.nextuid = 1;
s0.fancymessage = "";
s0.fancyalpha = 0;
s0.fancycolor = 16777215;
;
}
});
$EV("o_networking","Draw","0",function(){ const s0 = this;
{
var connection = $G.connection;
if ($t((($B.room == (0/*r_menu*/))))) {
$f.draw_clear.call(s0,(0));
var xoffset = ((($G.view_width_val - 640)) / 2);
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0);
s0.scroll += 0.25;
if ($t(((s0.scroll > 400)))) { s0.scroll = 0; }
s0.scroll2 += 0.5;
if ($t(((s0.scroll2 > 400)))) { s0.scroll2 = 0; }
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,xoffset,s0.scroll,1,1,0,(16777215),0.2);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,xoffset,(s0.scroll - 400),1,1,0,(16777215),0.2);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,(600 + xoffset),(s0.scroll2 + 400),(-(1)),(-(1)),0,(16777215),0.4);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,(600 + xoffset),(((s0.scroll2 + 400)) - 400),(-(1)),(-(1)),0,(16777215),0.4);
$F.text.call(s0,($G.view_width_val / 2),48,"Hidden multiplayer zone",8421504);
if ($t((s0.connecting))) {
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,0.75);
$F.text.call(s0,($G.view_width_val / 2),($G.view_height_val / 2),"Connecting...\nthe game will start as soon as you connect.",($t(((s0.index != (-(1))))) ? 65280 : 65535));
} else {
var point1 = $f.point_in_circle.call(s0,$G.cursorx,$G.cursory,($G.view_width_val / 2),((($G.view_height_val / 2)) - 32),16);
var point2 = $f.point_in_circle.call(s0,$G.cursorx,$G.cursory,($G.view_width_val / 2),((($G.view_height_val / 2)) + 32),16);
var point3 = $f.point_in_circle.call(s0,$G.cursorx,$G.cursory,($G.view_width_val / 2),((($G.view_height_val / 2)) + 72),16);
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) && (s0.index == (-(1))))))) {
if ($t((point1))) {
s0.socket = $f.network_create_server.call(s0,0,connection.port,1);
($G.gamestarttimer++);
$G.is_host = 1;
s0.index = 0;
(s0.alarm ??= [])[0] = ((60) * 3);
$f.window_set_caption.call(s0,"Host");
}
if ($t((point2))) {
s0.socket = $f.network_create_socket.call(s0,(0));
$f.network_connect_async.call(s0,s0.socket,connection.ip,connection.port);
s0.connecting = 1;
$G.is_host = 0;
$f.window_set_caption.call(s0,"Client");
}
if ($t((point3))) { s0.ipprompt = $f.get_string_async.call(s0,"IP",connection.ip); }
}
$F.text.call(s0,($G.view_width_val / 2),(((($G.view_height_val / 2)) - 32) - ((point1 * 2))),"Host",($t(point1) ? 65535 : 16777215));
$F.text.call(s0,($G.view_width_val / 2),((((($G.view_height_val / 2)) + 32)) - ((point2 * 2))),"Join",($t(point2) ? 65535 : 16777215));
$F.text.call(s0,($G.view_width_val / 2),((((($G.view_height_val / 2)) + 72)) - ((point3 * 2))),("IP: " + $f.string.call(s0,connection.ip)),($t(point3) ? 65535 : 16777215));
}
if ($t((($G.gamestarttimer > 0)))) {
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,($G.gamestarttimer / 15));
$f.draw_sprite_ext.call(s0,(46/*ui_beforeGameStarts*/),($f.floor.call(s0,($G.gamestarttimer / 10)) % 2),($B.room_width / 2),($B.room_height / 2),$oi(14).loadPicScale,$oi(14).loadPicScale,0,(16777215),($G.gamestarttimer / 60));
}
}
$F.text.call(s0,($G.view_width_val / 2),48,s0.fancymessage,s0.fancycolor,s0.fancyalpha);
if ($t(((s0.fancyalpha > 0)))) { s0.fancyalpha -= 0.02; }
}
});
$EV("o_networking","Other","10",function(){ const s0 = this;
{
var state = $f.buffer_create.call(s0,1,(1),1);
$f.buffer_write.call(s0,state,(1),(3));
s0.send_packet(state);
$f.buffer_delete.call(s0,state);
;
}
});
$EV("o_networking","Other","63",function(){ const s0 = this;
{
if ($t((($t($f.ds_map_find_value.call(s0,$B.async_load,"status")) && ($f.ds_map_find_value.call(s0,$B.async_load,"id") == s0.ipprompt))))) { $G.connection.ip = $f.ds_map_find_value.call(s0,$B.async_load,"result"); }
}
});
$EV("o_networking","Other","68",function(){ const s0 = this;
{
if ($t((($f.ds_map_find_value.call(s0,$B.async_load,"type") == 1)))) {
s0.connectedsocket = $f.ds_map_find_value.call(s0,$B.async_load,"socket");
var p = s0.make_packet([[1,(1)],[1,(s0.nextuid++)]]);
s0.send_packet(p);
$f.fancy_text.call(s0,"Somebody has connected!",65280);
$f.audio_play_sound.call(s0,(178/*s_pill_good*/),0,0);
} else { if ($t((($f.ds_map_find_value.call(s0,$B.async_load,"type") == 2)))) {
$f.audio_play_sound.call(s0,(179/*s_pill_bad*/),0,0);
$f.fancy_text.call(s0,"Somebody has left...",255);
} else { if ($t((($f.ds_map_find_value.call(s0,$B.async_load,"type") == 3)))) {
var data = $f.ds_map_find_value.call(s0,$B.async_load,"buffer");
$f.show_debug_message.call(s0,$f.json_encode.call(s0,$B.async_load));
var datatype = $f.buffer_read.call(s0,data,(1));
switch ((datatype)) {
case (1): {
s0.index = $f.buffer_read.call(s0,data,(1));
s0.connecting = 0;
($G.gamestarttimer++);
$f.audio_play_sound.call(s0,(178/*s_pill_good*/),0,0);
$f.fancy_text.call(s0,"Connected!",65280);
break;
}
case (3): {
break;
}
}
} } }
;
}
});
$EV("o_networking","Step","0",function(){ const s0 = this;
{
if ($t(((($t($G.is_host) && (!($t(s0.alarm[0])))) && $t($f.instance_exists.call(s0,(15/*o_control*/))))))) { $f.event_user.call(s0,0); }
}
});
$EV("o_null","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_null","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 400;
s0.hp = 400;
s0.hpbaroffset = 48;
s0.speedmod = $f.random_range.call(s0,0.2,0.45);
s0.scale = 1.1;
s0.shadowscale = 1.1;
s0.damage = 12;
s0.drawLayer = (278/*o_null_layer*/);
s0.explodedsprite = (210/*gaper_exploded*/);
s0.comingthroughlastframe = 11.5;
s0.greed = 3;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_null","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_null","Step_0");
$F.check_pushed.call(s0,true);
if ($t((($t(s0.attacking) || (s0.hittimer > 0))))) { s0.image_alpha += ((((1 - s0.image_alpha)) * $F.gn.call(s0,0.1))); } else { s0.image_alpha += ((((0 - s0.image_alpha)) * $F.gn.call(s0,0.1))); }
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 11.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 6) && (s0.image_index <= 8)))) || (s0.image_index < 1.5))))) {
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod / 4),true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 4),true);
} else {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 12)))) { s0.image_index = 12; }
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 14)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.frost_bite.call(s1);
$F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/));
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((12 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((12 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_options","CleanUp","0",function(){ const s0 = this;
{
$f.ds_stack_destroy.call(s0,s0.category_stack);
}
});
$EV("o_options","Create","0",function(){ const s0 = this;
{
s0.rp_warning = 0;
s0.erasing_progress = 0;
s0.back_pressed = false;
s0.sliderheld = 0;
s0.editing_mode = false;
s0.text_input_element = undefined;
s0.text_input_cursor = "";
s0.text_input_timer = 0;
s0.text_input_shake = 0;
s0.await_input = 0;
s0.await_keybind = undefined;
s0.category = 0;
s0.category_stack = $f.ds_stack_create.call(s0);
s0.slider = undefined;
s0.slider_change = 0;
s0.slider_x = 0;
s0.pointed_item = 0;
s0.item_count = (-(1));
s0.mouse_active = true;
s0.mx_last = 0;
s0.my_last = 0;
s0.mousex = 0;
s0.mousey = 0;
s0.drawx = 0;
s0.drawy = 0;
s0.startdrawy = 0;
s0.draw_step_size = 16;
s0.option_width = 0;
s0.option_height = 0;
s0.option_selected = 0;
s0.option_can_change = true;
s0.option_list_max = 0;
s0.debris = (-(4));
s0.wait = true;
s0.press = 0;
s0.disclaimer_pop = 0;
s0.options = [];
s0.option_list = undefined;
s0.option_number = (-(1));
s0.category_names = {};
s0.gamemode_scale = 1;
s0.gamemode_last = (-(1));
s0.last_change = 0;
s0.ingame = ($B.room == (1/*r_game*/));
s0.depth = ($oi(14).depth - 1);
s0.option_category_begin = $bind(s0, function(arg0){ const s0 = this;
{
if ($t(((s0.option_number != (-(1)))))) { s0.option_category_end(); }
s0.option_list = [];
s0.option_number = arg0;
}
});
s0.option_category_end = $bind(s0, function(){ const s0 = this;
{
if ($t(((s0.option_number == (-(1)))))) { return; }
(s0.options ??= [])[s0.option_number] = s0.option_list;
s0.option_list = undefined;
s0.option_number = (-(1));
}
});
s0.option_element_create = $bind(s0, function(arg0){ const s0 = this;
{
if ($t(((s0.option_list == undefined)))) { return; }
if ($t((($t($f.variable_struct_get.call(s0,arg0,"desktop_only")) && $t($G.is_mobile_val))))) { return; }
if ($t((($t($f.variable_struct_get.call(s0,arg0,"mobile_only")) && (!($t($G.is_mobile_val))))))) { return; }
if ($t(((($f.variable_struct_get.call(s0,arg0,"ingame") != undefined) && (arg0.ingame != s0.ingame))))) {
if ($t(((s0.option_number != (0))))) { return; }
$f.variable_struct_set.call(s0,arg0,"available",false);
$f.variable_struct_set.call(s0,arg0,"condition",undefined);
}
$f.variable_struct_set.call(s0,arg0,"type",($f.variable_struct_get.call(s0,arg0,"type") ?? "button"));
$f.variable_struct_set.call(s0,arg0,"name",($f.variable_struct_get.call(s0,arg0,"name") ?? "BUTTON"));
$f.variable_struct_set.call(s0,arg0,"description",($f.variable_struct_get.call(s0,arg0,"description") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"visible",($f.variable_struct_get.call(s0,arg0,"visible") ?? true));
$f.variable_struct_set.call(s0,arg0,"available",($f.variable_struct_get.call(s0,arg0,"available") ?? true));
$f.variable_struct_set.call(s0,arg0,"skip",($f.variable_struct_get.call(s0,arg0,"skip") ?? false));
$f.variable_struct_set.call(s0,arg0,"value",($f.variable_struct_get.call(s0,arg0,"value") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"category",($f.variable_struct_get.call(s0,arg0,"category") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"gamemode",($f.variable_struct_get.call(s0,arg0,"gamemode") ?? undefined));
if ($t(((arg0.type == "switch")))) { $f.variable_struct_set.call(s0,arg0,"states",($f.variable_struct_get.call(s0,arg0,"states") ?? ["switchOptionStateOff","switchOptionStateOn"])); }
if ($t(((arg0.type == "input")))) {
$f.variable_struct_set.call(s0,arg0,"previous",undefined);
$f.variable_struct_set.call(s0,arg0,"validate",($f.variable_struct_get.call(s0,arg0,"validate") ?? undefined));
}
$f.variable_struct_set.call(s0,arg0,"draw",($f.variable_struct_get.call(s0,arg0,"draw") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"click",($f.variable_struct_get.call(s0,arg0,"click") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"click_post",($f.variable_struct_get.call(s0,arg0,"click_post") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"name_get",($f.variable_struct_get.call(s0,arg0,"name_get") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"value_get",($f.variable_struct_get.call(s0,arg0,"value_get") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"description_get",($f.variable_struct_get.call(s0,arg0,"description_get") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"condition",($f.variable_struct_get.call(s0,arg0,"condition") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"sprite",($f.variable_struct_get.call(s0,arg0,"sprite") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"sound",($f.variable_struct_get.call(s0,arg0,"sound") ?? (196/*s_scroll_down*/)));
$f.variable_struct_set.call(s0,arg0,"key",($f.variable_struct_get.call(s0,arg0,"key") ?? undefined));
$f.variable_struct_set.call(s0,arg0,"width",($f.variable_struct_get.call(s0,arg0,"width") ?? 240));
$f.variable_struct_set.call(s0,arg0,"height",($f.variable_struct_get.call(s0,arg0,"height") ?? $f.string_height.call(s0,$f.string_hash_to_newline.call(s0,arg0.name))));
$f.variable_struct_set.call(s0,arg0,"anim",0);
$f.variable_struct_set.call(s0,arg0,"splat",0);
$f.variable_struct_set.call(s0,arg0,"hold",($f.variable_struct_get.call(s0,arg0,"hold") ?? false));
$f.variable_struct_set.call(s0,arg0,"hold_time_max",($f.variable_struct_get.call(s0,arg0,"hold_time_max") ?? 60));
$f.variable_struct_set.call(s0,arg0,"hold_time",0);
if ($t((((arg0.type == "category") || $t($F.__is_undefined_override.call(s0,arg0.key)))))) { $f.variable_struct_set.call(s0,arg0,"halign",($f.variable_struct_get.call(s0,arg0,"halign") ?? 1)); }
$f.variable_struct_set.call(s0,arg0,"halign",($f.variable_struct_get.call(s0,arg0,"halign") ?? 0));
$f.variable_struct_set.call(s0,arg0,"valign",($f.variable_struct_get.call(s0,arg0,"valign") ?? 1));
if ($t(((arg0.type == "list")))) {
$f.variable_struct_set.call(s0,arg0,"list",($f.variable_struct_get.call(s0,arg0,"list") ?? []));
arg0.list_kind = "numeric";
for (var i = 0; (i < $f.array_length.call(s0,arg0.list)); (i++)) {
if ($t(((!($t($f.is_numeric.call(s0,arg0.list[i]))))))) {
arg0.list_kind = "collection";
break;
}
}
}
$f.variable_struct_set.call(s0,arg0,"global",false);
if ($t(($f.is_string.call(s0,arg0.key)))) {
$f.variable_struct_set.call(s0,arg0,"global",($f.string_char_at.call(s0,arg0.key,1) == "*"));
if ($t((arg0.global))) { arg0.key = $f.string_delete.call(s0,arg0.key,1,1); }
}
arg0.load = $f.method.call(s0,arg0,$bind(s0, function(){ const s0 = this;
{
if ($t(($G))) { s0.value = $F.load_data_global.call(s0,s0.key); } else { s0.value = $F.save_get_val.call(s0,s0.key); }
}
}));
arg0.save = $f.method.call(s0,arg0,$bind(s0, function(){ const s0 = this;
{
if ($t(($G))) { $F.save_data_global.call(s0,s0.key,s0.value); } else { $F.save_set_val.call(s0,s0.key,s0.value); }
}
}));
if ($t((((arg0.key != undefined) && (arg0.value == undefined))))) { arg0.load(); }
arg0.bottom = false;
if ($t(((arg0.type == "back")))) {
for (const s1 of $with(s0, (arg0))) {
s1.name = "gamePausedBack";
s1.type = "button";
s1.click = $bind(s1, function(){ const s0 = this;
{
for (const s1 of $with(s0, ((59/*o_options*/)))) { $f.event_perform.call(s1,(9),(8)); }
}
});
s1.halign = 1;
s1.bottom = true;
}
} else { if ($t(((arg0.type == "switch")))) {
$f.variable_struct_set.call(s0,arg0,"sound",(201/*s_switch*/));
} }
$f.array_push.call(s0,s0.option_list,arg0);
}
});
s0.option_elements_create = $bind(s0, function(){ const s0 = this;
{
for (var i = 0; (i < arguments.length); (i++)) {
if ($t(((!($t($F.__is_undefined_override.call(s0,arguments[i]))))))) { s0.option_element_create(arguments[i]); }
}
}
});
s0.category_set = $bind(s0, function(arg0,arg1 = true){ const s0 = this;
{
if ($t(((arg0 >= $f.array_length.call(s0,s0.options))))) {
$F.print.call(s0,"Can't change category to",arg0,", ID number exceeded",$f.array_length.call(s0,s0.options));
return;
}
if ($t((((s0.category != arg0) && $t(arg1))))) { $f.ds_stack_push.call(s0,s0.category_stack,s0.category); }
if ($t((((arg0 == (2)) || (arg0 == (7)))))) { $oi(14).show_logo = false; } else { if ($t((((s0.category == (2)) || (s0.category == (7)))))) { $oi(14).show_logo = true; } }
s0.category = arg0;
var items = s0.options[arg0];
s0.last_change = ($G.time + 2);
s0.pointed_item = (-(1));
s0.item_count = (-(1));
for (var i = 0; (i < $f.array_length.call(s0,items)); (i++)) {
var item = items[i];
item.appear = 0;
if ($t((($f.variable_struct_get.call(s0,item,"awake") != undefined)))) { $F.method_execute.call(s0,item.awake,item); }
if ($t(((item.type == "keybind")))) {
if ($t(((item.condition != undefined)))) { item.available = $F.method_execute.call(s0,item.condition,item); }
if ($t(((!($t(item.available)))))) { item.visible = false; } else { item.visible = true; }
}
}
if ($t(($G.is_mobile_val))) {
s0.mousex = (-(1000));
s0.mousey = (-(1000));
}
$F.s_play.call(s0,(195/*s_scroll_up*/));
}
});
s0.category_get = $bind(s0, function(arg0){ const s0 = this;
{
if ($t(((arg0 >= $f.array_length.call(s0,s0.options))))) { return; }
return s0.options[arg0];
}
});
s0.draw_inline_switch = $bind(s0, function(arg0){ const s0 = this;
{
$f.draw_text_nt.call(s0,s0.drawx,s0.drawy,(($F.loc.call(s0,arg0.name) + ": ") + $F.loc.call(s0,arg0.states[+(arg0.value ?? 0)])));
return true;
}
});
s0.element_functions = {};
$f.variable_struct_set.call(s0,s0.element_functions,"category",$bind(s0, function(arg0){ const s0 = this;
{
s0.category_set(arg0.category);
s0.wait = true;
}
}));
$f.variable_struct_set.call(s0,s0.element_functions,"switch",$bind(s0, function(arg0){ const s0 = this;
{
arg0.value ^= 1;
}
}));
$f.variable_struct_set.call(s0,s0.element_functions,"gamemode",$bind(s0, function(arg0){ const s0 = this;
{
var mode = arg0.gamemode;
if ($t((((mode == 1) || (mode == 2))))) {
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
if ($t(((!($t($G.fastMode)))))) {
var gamestart = $f.audio_play_sound.call(s0,(233/*mus_lalala*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
$F.json_delete.call(s0,$G.currentRunFile);
$G.gameMode = (mode - 1);
$G.gamestarttimer = 1;
for (const s1 of $with(s0, ((14/*o_overgame*/)))) { s1.menu_mode = 0; }
} else {
for (const s1 of $with(s0, ((14/*o_overgame*/)))) { s1.menu_mode = 7; }
}
}
}));
$f.variable_struct_set.call(s0,s0.element_functions,"list",$bind(s0, function(arg0){ const s0 = this;
{
var list = arg0.list;
var index = $F.array_indexof.call(s0,list,arg0.value);
if ($t((((index != (-(1))) && ($f.array_length.call(s0,list) > ((index + 1))))))) { arg0.value = list[(index + 1)]; } else { arg0.value = list[0]; }
}
}));
$f.variable_struct_set.call(s0,s0.element_functions,"input",$bind(s0, function(arg0){ const s0 = this;
{
var v = ($F.method_execute.call(s0,arg0.value_get,arg0) ?? arg0.value);
arg0.previous = v;
$B.keyboard_string = v;
s0.text_input_element = arg0;
s0.text_input_timer = 0;
}
}));
$f.variable_struct_set.call(s0,s0.element_functions,"keybind",$bind(s0, function(arg0){ const s0 = this;
{
s0.text_input_timer = 0;
s0.await_input = true;
s0.await_keybind = arg0;
$B.keyboard_lastkey = (-(1));
$B.mouse_lastbutton = (-(1));
}
}));
$F.foreach.call(s0,s0.options,$bind(s0, function(arg0){ const s0 = this;
{
for (var i = 0; (i < $f.array_length.call(s0,arg0)); (i++)) {
var v = arg0[i];
if ($t(($f.is_method.call(s0,$f.variable_struct_get.call(s0,v,"awake"))))) { $F.method_execute.call(s0,v.awake,v); }
}
}
}));
$f.event_user.call(s0,10);
s0.dispose_on_empty = false;
s0.description_popup = 0;
s0.description = "";
s0.selected_option = undefined;
s0.pointed_item_last = (-(1));
s0.version_visible = true;
;
}
});
$EV("o_options","Destroy","0",function(){ const s0 = this;
{
return;
}
});
$EV("o_options","Draw","0",function(){ const s0 = this;
{
if ($t((($t($f.mouse_check_button.call(s0,(1))) || (!($t($G.is_mobile_val))))))) {
s0.mousex = $f.device_mouse_x.call(s0,0);
s0.mousey = $f.device_mouse_y.call(s0,0);
} else {
s0.mousex = (-(1000));
s0.mousey = (-(1000));
}
var mmode = $oi(14).menu_mode;
if ($t((((mmode != 0) && ($B.room == (0/*r_menu*/)))))) {
s0.wait = true;
s0.option_selected = (-(1));
return;
}
var halign = $f.draw_get_halign.call(s0);
var valign = $f.draw_get_valign.call(s0);
var is_long_description = false;
$f.event_user.call(s0,0);
if ($t((s0.description_popup))) {
$f.draw_set_halign.call(s0,(1));
$f.draw_set_valign.call(s0,(1));
if ($t(((!($t($F.__is_undefined_override.call(s0,s0.description))))))) {
var str = $F.loc.call(s0,s0.description);
$F.text.call(s0,($G.view_width_val / 2),(($G.view_height_val - 10) - s0.description_popup),str,10066329);
if ($t((($f.string_width.call(s0,str) > (($B.room_width * 0.7)))))) { is_long_description = true; }
}
(s0.description_popup--);
}
$f.draw_set_halign.call(s0,halign);
$f.draw_set_valign.call(s0,valign);
if ($t((s0.ingame))) {
var img = 1;
$F.scr_draw_social_buttons.call(s0);
if ($t((((s0.pointed_item_last != (-(1))) && (s0.category == (1)))))) { img = s0.pointed_item_last; }
var num = $f.sprite_get_number.call(s0,(20/*ui_pause_isaac*/));
$f.draw_sprite.call(s0,(20/*ui_pause_isaac*/),(num * ((img / s0.item_count))),($G.view_width_val / 2),48);
if ($t((($G.gameendtimer > 0)))) { $F.draw_rectangle_plain.call(s0,0,0,$G.view_width_val,$G.view_height_val,0,($G.gameendtimer / 30)); }
}
if ($t((($t(s0.version_visible) && (!($t(is_long_description))))))) {
$f.draw_set_halign.call(s0,(2));
$F.text.call(s0,($B.room_width - 8),($B.room_height - 15),$G.version,$F.__verCol(),1);
$f.draw_set_halign.call(s0,(1));
}
;
}
});
$EV("o_options","KeyPress","8",function(){ const s0 = this;
{
if ($t((($t($G.consoleActive) || (s0.text_input_element != undefined))))) { return; }
if ($t((((s0.category == (0)) || $t((($t(s0.dispose_on_empty) && $t($f.ds_stack_empty.call(s0,s0.category_stack))))))))) { $f.event_user.call(s0,2); } else { s0.category_set(((!($t($f.ds_stack_empty.call(s0,s0.category_stack)))) ? $f.ds_stack_pop.call(s0,s0.category_stack) : (0)),false); }
if ($t((s0.rp_warning))) {
s0.rp_warning = 0;
s0.category = 0;
}
s0.press = 0;
s0.slider = undefined;
s0.await_input = false;
s0.await_keybind = undefined;
if ($t(((!($t(s0.ingame)))))) { $f.audio_resume_all.call(s0); }
;
}
});
$EV("o_options","Other","10",function(){ const s0 = this;
{
$f.draw_set_valign.call(s0,(1));
$f.draw_set_halign.call(s0,(1));
var mx = s0.mousex;
var my = s0.mousey;
var draw_w = $G.view_width_val;
var draw_h = $G.view_height_val;
s0.option_can_change = true;
if ($t(((s0.text_input_element != undefined)))) {
var opt = s0.text_input_element;
var name = ($F.method_execute.call(s0,opt.name_get,opt) ?? opt.name);
var val = opt.value;
s0.drawx = (draw_w / 2);
s0.drawy = (draw_h / 2);
if ($t(($G.is_mobile_val))) {
if ($t(((!($t($f.keyboard_virtual_status.call(s0))))))) { $f.scrShowVirtualKeyboard.call(s0); } else { s0.drawy -= 48; }
}
$F.render_text.call(s0,s0.drawx,(s0.drawy - 16),((($t(((s0.text_input_shake > 0))) ? "@r" : "@w")) + $F.loc.call(s0,name)));
if ($t(((s0.text_input_shake > 0)))) {
s0.text_input_shake = $f.lerp.call(s0,s0.text_input_shake,0,0.4);
s0.drawx += $F.orandom.call(s0,(s0.text_input_shake / 2));
if ($t(((!($t(s0.text_input_shake)))))) { s0.text_input_shake = 0; }
}
$f.draw_text_shadow.call(s0,s0.drawx,s0.drawy,($F.loc.call(s0,$f.string.call(s0,val)) + s0.text_input_cursor));
if ($t((($B.keyboard_string != val)))) {
s0.text_input_cursor = "|";
s0.text_input_timer = 0;
if ($t(((!($t($F.method_execute.call(s0,opt.validate,opt,$B.keyboard_string,false))))))) {
opt.value = $B.keyboard_string;
$F.s_play.call(s0,(188/*s_baby_fail*/));
} else {
s0.text_input_shake += 5;
$F.s_play_pitch.call(s0,s,0.4);
$B.keyboard_string = val;
}
}
if ($t((($t($f.keyboard_check_pressed.call(s0,(13))) || $t(s0.back_pressed))))) {
if ($t(($G.is_mobile_val))) { $f.keyboard_virtual_hide.call(s0); }
if ($t(((!($t($F.method_execute.call(s0,opt.validate,opt,opt.value,true))))))) {
if ($t((s0.option_can_change))) {
opt.save();
$F.scr_options_update.call(s0);
}
} else {
opt.value = opt.previous;
}
s0.text_input_element = undefined;
s0.back_pressed = false;
}
(s0.text_input_timer++);
if ($t(((s0.text_input_timer > 20)))) {
s0.text_input_cursor = ($t(((s0.text_input_cursor == "|"))) ? "" : "|");
s0.text_input_timer = 0;
}
return;
}
if ($t((s0.sliderheld))) {
(s0.sliderheld--);
if ($t(((!($t(s0.sliderheld)))))) { $F.s_play.call(s0,(188/*s_baby_fail*/)); }
}
$f.draw_set_color.call(s0,(16777215));
var press = (($t($F.mouse_ui_clicked.call(s0)) || $t((($t($F.is_gamepad.call(s0)) && $t($f.gamepad_button_check_pressed.call(s0,0,(32769))))))) || $t((($t($F.is_keyboard.call(s0)) && $t($f.keyboard_check_pressed.call(s0,(13)))))));
var yoff = (6 * ((s0.category != 0)));
var items = s0.options[s0.category];
if ($t((($t($f.keyboard_check.call(s0,(18))) || $t(s0.wait))))) { press = 0; }
if ($t((($t($G.gamestarttimer) || $t($G.gameendtimer))))) {
s0.mousex = (-(1000));
s0.mousey = (-(1000));
press = 0;
}
if ($t(((((mx != s0.mx_last) || (my != s0.my_last)) || $t($f.mouse_check_button_pressed.call(s0,(-1))))))) { s0.mouse_active = true; }
s0.mx_last = mx;
s0.my_last = my;
var kv = ($f.keyboard_check_pressed.call(s0,(40)) - $f.keyboard_check_pressed.call(s0,(38)));
var kh = ($f.keyboard_check_pressed.call(s0,(39)) - $f.keyboard_check_pressed.call(s0,(37)));
if ($t(((kv == 0)))) { kv = ($f.gamepad_button_check_pressed.call(s0,0,(32782)) - $f.gamepad_button_check_pressed.call(s0,0,(32781))); }
if ($t(((kh == 0)))) { kh = ($f.gamepad_button_check_pressed.call(s0,0,(32784)) - $f.gamepad_button_check_pressed.call(s0,0,(32783))); }
if ($t(((s0.item_count != (-(1)))))) {
if ($t(((kv != 0)))) {
do {
s0.pointed_item += kv;
if ($t(((s0.pointed_item >= s0.item_count)))) { s0.pointed_item = 0; }
if ($t(((s0.pointed_item < 0)))) { s0.pointed_item = (s0.item_count - 1); }
} while (!($t((items[s0.pointed_item].visible))));
s0.mouse_active = false;
$F.s_play_pitch.call(s0,(203/*snd_blip*/),(1 - ((s0.pointed_item / ((s0.pointed_item + s0.item_count))))));
}
}
if ($t((s0.await_input))) {
var k = (-(1));
var type = 0;
if ($t(((s0.text_input_timer > 5)))) {
if ($t(($F.is_gamepad.call(s0)))) {
k = $f.scr_gamepad_anykey.call(s0);
type = 1;
} else { if ($t(($F.is_keyboard.call(s0)))) {
type = 0;
if ($t(((($B.keyboard_lastkey != (-(1))) && $t($f.keyboard_check_pressed.call(s0,$B.keyboard_lastkey)))))) { k = $B.keyboard_lastkey; } else { if ($t(((($B.mouse_lastbutton != (-(1))) && $t($f.mouse_check_button_pressed.call(s0,$B.mouse_lastbutton)))))) { k = $B.mouse_lastbutton; } }
} }
}
if ($t(((k != (-(1)))))) {
s0.await_input = false;
s0.await_keybind = undefined;
$F.s_play.call(s0,(196/*s_scroll_down*/));
}
$B.keyboard_lastkey = (-(1));
$B.mouse_lastbutton = (-(1));
(s0.text_input_timer++);
if ($t(((s0.text_input_timer > 60)))) { s0.text_input_timer = 0; }
press = 0;
}
s0.draw_step_size = 18;
if ($t(($G.is_mobile_val))) { s0.draw_step_size += 8; }
s0.drawx = (draw_w / 2);
s0.drawy = 0;
var _count = 0;
for (var i = 0; (i < $f.array_length.call(s0,items)); (i++)) {
var opt = items[i];
if ($t((((opt == undefined) || $t((((opt != undefined) && (!($t(opt.visible)))))))))) { continue; }
if (!opt.samerow) { s0.drawy += $f.max.call(s0,opt.height,s0.draw_step_size); }
(_count++);
}
if ($t(((s0.item_count == (-(1)))))) { s0.item_count = _count; }
s0.drawy = (((((draw_h / 2)) - ((s0.drawy / 2)))) + 52);
if ($t(((s0.category == (2))))) { s0.drawy += 56; }
s0.startdrawy = s0.drawy;
$f.draw_set_color.call(s0,(16777215));
var any = undefined;
for (var i = 0; (i < s0.item_count); (i++)) {
var opt = items[i];
s0.drawx = (draw_w / 2);
if ($t((((opt == undefined) || $t((((opt != undefined) && (!($t(opt.visible)))))))))) { continue; }
if ($t((($G.time < ((s0.last_change + i)))))) {
opt.anim = 2;
continue;
} else { if ($t((($G.time == ((s0.last_change + i)))))) {
$F.s_play_pitch.call(s0,(195/*s_scroll_up*/),(((1.3 - (((i / (((i + s0.item_count) + s0.category))) / 2)))) + $f.random.call(s0,0.01)));
} }
if ($t((opt.bottom))) { s0.drawy = $f.min.call(s0,(s0.drawy + 16),($G.view_height_val - 20)); }
if (opt.xoff) { s0.drawx += opt.xoff; }
if (opt.samerow) { s0.drawy = s0.__rowy; } else { s0.__rowy = s0.drawy; }
$f.draw_set_halign.call(s0,opt.halign);
$f.draw_set_valign.call(s0,opt.valign);
var _w = (opt.width * 0.5);
var _h = opt.height;
if ($t(($G.is_mobile_val))) {
_h *= 0.5;
if ($t(((opt.type != "category")))) { _h += 3; }
} else {
_h *= 0.33;
}
var pointed = 0;
if ($t(((opt.condition != undefined)))) { opt.available = $F.method_execute.call(s0,opt.condition,opt); }
if ($t((s0.mouse_active))) {
pointed = ((s0.mousex > 0) && $t($f.point_in_rectangle.call(s0,mx,my,(s0.drawx - _w),(s0.drawy - _h),((s0.drawx + _w) + (($t(((opt.type == "slider"))) ? 96 : 0))),(s0.drawy + _h))));
if ($t((($t(((((s0.slider == undefined) && $t(pointed)) && $t(opt.available)))) || (s0.slider == opt))))) {
any = opt;
if ($t(((s0.pointed_item != i)))) {
$F.s_play_pitch.call(s0,(203/*snd_blip*/),(((1 - ((i / s0.item_count)))) + 0.3));
s0.pointed_item = i;
}
}
s0.option_selected = (s0.pointed_item == i);
if ($t(((s0.slider == undefined)))) {
if ($t(((((opt.type == "slider") && $t(pointed)) && $t($F.mouse_ui_clicked.call(s0)))))) { s0.option_selected = true; }
} else {
s0.option_selected = (opt == s0.slider);
}
if ($t(((s0.editing_mode == 2)))) {
s0.option_selected = false;
pointed = false;
}
} else {
s0.option_selected = (s0.pointed_item == i);
if ($t((($t(s0.option_selected) && (s0.mousex > 0))))) {
pointed = true;
any = opt;
if ($t(((opt.type == "slider")))) {
if ($t(((kh != 0)))) {
s0.slider_change = 2;
s0.slider = opt;
var _max = 1;
var _step = (kh * 0.1);
if ($t(((opt.key == "visual_screenshake")))) { _max = 2; }
opt.value = $f.clamp.call(s0,(opt.value + _step),0,_max);
}
}
}
}
if ($t((s0.await_input))) {
if ($t(((s0.await_keybind == opt)))) { s0.option_selected = true; } else { s0.option_selected = false; }
}
s0.drawy -= ((opt.anim - s0.option_selected));
$f.draw_set_color.call(s0,($t(opt.available) ? (16777215) : 3355443));
if ($t((s0.option_selected))) {
$f.draw_set_color.call(s0,(65535));
if ($t((((opt.type == "gamemode") && (opt.gamemode == 2))))) { $f.draw_set_color.call(s0,3092440); }
if ($t((opt.hold))) {
press = false;
if ($t(($f.mouse_check_button.call(s0,(1))))) {
opt.hold_time += (1 + $G.fastMode);
if ($t((((!($t($f.is_real.call(s0,$f.variable_struct_get.call(s0,opt,"__sound"))))) || (!($t($f.audio_is_playing.call(s0,$f.variable_struct_get.call(s0,opt,"__sound"))))))))) { $f.variable_struct_set.call(s0,opt,"__sound",$F.s_play.call(s0,(34/*s_charger_precharge*/),(0.9 * ((1 + $G.fastMode))))); }
if ($t(((opt.hold_time >= opt.hold_time_max)))) { press = true; }
} else { if ($t((opt.hold_time))) {
opt.hold_time = $f.round.call(s0,$f.lerp.call(s0,opt.hold_time,0,0.33));
$f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/));
$f.variable_struct_set.call(s0,opt,"__sound",(-(1)));
} }
var side = $f.sign.call(s0,(s0.drawx - $f.device_mouse_x.call(s0,0)));
if ($t((((!($t($G.is_mobile_val))) || (side == 0))))) { side = 1; }
var xx = (s0.drawx + (((((($f.string_width.call(s0,$F.loc.call(s0,opt.name)) / 2)) + 16)) * side)));
var progress = (opt.hold_time / opt.hold_time_max);
var img = (40 * progress);
$f.draw_sprite_ext.call(s0,(317/*charger_spin*/),0,xx,s0.drawy,1,1,0,(16777215),1);
if ($t((($f.floor.call(s0,img) > 0)))) { $f.draw_sprite_ext.call(s0,(317/*charger_spin*/),img,xx,s0.drawy,1,1,0,(65280),progress); }
}
if ($t((((opt.type == "slider") && $t($f.mouse_check_button_pressed.call(s0,(1))))))) {
if ($t(((s0.slider == undefined)))) {
s0.slider = opt;
s0.slider_x = ((s0.drawx + 30) + 30);
$F.s_play.call(s0,(195/*s_scroll_up*/));
}
} else { if ($t(((($t(opt.available) && $t((($t(press) || $t(s0.slider_change))))) && (!($t(s0.wait))))))) {
var r = undefined;
if ($t(($f.is_method.call(s0,opt.click)))) { r = $F.method_execute.call(s0,opt.click,opt); }
if ($t(((r == undefined)))) { r = $F.method_execute.call(s0,$f.variable_struct_get.call(s0,s0.element_functions,opt.type),opt); }
if ($t(($f.is_method.call(s0,opt.click_post)))) { r = $F.method_execute.call(s0,opt.click_post,opt); }
if ($t((((opt.key != undefined) && $t(s0.option_can_change))))) {
opt.save();
$F.scr_options_update.call(s0);
}
if ($t(((s0.slider_change == 2)))) {
$F.s_play.call(s0,(196/*s_scroll_down*/));
s0.slider_change = false;
s0.slider = undefined;
} else { if ($t(((!($t(s0.slider_change)))))) {
$F.s_play.call(s0,opt.sound);
} }
} }
} else { if ($t((opt.hold_time))) {
$f.audio_stop_sound.call(s0,(34/*s_charger_precharge*/));
opt.hold_time = 0;
} }
var draw = true;
if ($t((($t(opt.draw) && $t($F.method_execute.call(s0,opt.draw,opt)))))) { draw = false; }
if ($t((draw))) {
var has_value = ($t((((opt.value != undefined) && (opt.type != "category")))) || (opt.type == "keybind"));
if ($t((has_value))) {
var off = (((opt.width / 2)) + 32);
s0.drawx -= off;
var name = opt.name;
if ($t(((opt.name_get != undefined)))) { name = $F.method_execute.call(s0,opt.name_get,opt); }
if ($t(((name != undefined)))) { $F.render_text.call(s0,s0.drawx,s0.drawy,$F.loc.call(s0,name)); }
s0.drawx += off;
var _size = 32;
s0.drawx += _size;
var val = opt.value;
if ($t(((opt.type == "keybind")))) {
if ($t(($F.is_gamepad.call(s0)))) {
var k = $F.keymap_get.call(s0,opt.key);
val = $F.scr_gamepad_key_name.call(s0,k);
if ($t(($G.keymap_get_noconsole_val))) { val = $F.scr_key_name.call(s0,k); }
} else { if ($t(($F.is_keyboard.call(s0)))) {
val = $F.scr_key_name.call(s0,$F.keymap_get.call(s0,opt.key));
} else {
val = "???";
} }
}
s0.option_list_max = ($t(((opt.type == "list"))) ? $f.array_length.call(s0,opt.list) : 0);
if ($t(((opt.value_get != undefined)))) { val = $F.method_execute.call(s0,opt.value_get,opt); }
if ($t(((val != undefined)))) {
if ($t(((opt.type == "slider")))) {
val = ($f.string.call(s0,$f.round.call(s0,(val * 100))) + "%");
s0.drawx += 30;
var wdef = ($f.sprite_get_width.call(s0,(337/*spr_ui_slider*/)) - 10);
var c = ($t(s0.option_selected) ? 65535 : 16777215);
$f.draw_set_color.call(s0,c);
$f.draw_line_width.call(s0,(s0.drawx - 3),s0.drawy,((s0.drawx + wdef) + 3),s0.drawy,8);
$f.draw_circle.call(s0,(s0.drawx + ((wdef * opt.value))),s0.drawy,6,false);
$f.draw_set_color.call(s0,(0));
$f.draw_line_width.call(s0,(s0.drawx - 2),s0.drawy,((s0.drawx + wdef) + 2),s0.drawy,6);
$f.draw_set_color.call(s0,c);
$f.draw_line_width.call(s0,s0.drawx,s0.drawy,(s0.drawx + ((wdef * opt.value))),s0.drawy,4);
$f.draw_set_color.call(s0,(0));
$f.draw_circle.call(s0,(s0.drawx + ((wdef * opt.value))),s0.drawy,5,false);
$f.draw_set_color.call(s0,c);
$f.draw_circle.call(s0,(s0.drawx + ((wdef * opt.value))),s0.drawy,4,false);
s0.drawx -= 30;
} else { if ($t(((opt.type == "list")))) {
if ($t((((opt.list_kind == "numeric") && $t($f.is_numeric.call(s0,val)))))) { val = (($f.string.call(s0,val) + "/") + $f.string.call(s0,s0.option_list_max)); } else { val = (("< " + $f.string.call(s0,val)) + " >"); }
} else { if ($t(((opt.type == "switch")))) {
if ($t((($t((($t($f.is_real.call(s0,val)) || $t($f.is_bool.call(s0,val))))) && (val < 2))))) { val = opt.states[+val]; }
} else { if ($t(((opt.type == "keybind")))) {
if ($t((($t(s0.await_input) && (s0.await_keybind == opt))))) {
val = ("@g" + "PRESS A KEY");
if ($t((((($G.time % 30)) > 20)))) { val = ("@q" + val); }
} else { if ($t(($F.is_gamepad.call(s0)))) {
val = "";
} }
} } } }
if ($t((((val != undefined) && (val != ""))))) { $F.render_text.call(s0,(s0.drawx - 16),s0.drawy,$F.loc.call(s0,val)); }
}
s0.drawx -= _size;
} else {
var name = $F.loc.call(s0,opt.name);
$F.render_text.call(s0,s0.drawx,s0.drawy,name);
if ($t((((opt.gamemode != undefined) && $t(s0.option_selected))))) {
var w = ((($f.string_width.call(s0,name) / 2)) + 12);
$f.draw_sprite.call(s0,(23/*ui_wave_skull*/),(opt.gamemode - 1),(s0.drawx - w),s0.drawy);
$f.draw_sprite.call(s0,(23/*ui_wave_skull*/),(opt.gamemode - 1),(s0.drawx + w),s0.drawy);
}
}
$F.method_execute.call(s0,$f.variable_struct_get.call(s0,s0.element_functions,(opt.type + "_draw")),opt);
}
s0.drawy += ((opt.anim - s0.option_selected));
if ($t((pointed))) {
s0.description = undefined;
if ($t(($f.is_method.call(s0,opt.description_get)))) { s0.description = $F.method_execute.call(s0,opt.description_get,opt); } else { if ($t(((!($t($F.__is_undefined_override.call(s0,opt.description))))))) { s0.description = opt.description; } }
if ($t(((s0.description != undefined)))) { s0.description_popup = 2; }
}
s0.drawy += $f.max.call(s0,opt.height,s0.draw_step_size);
if ($t(((opt.anim > 0)))) { (opt.anim--); }
$f.draw_set_valign.call(s0,(0));
}
if ($t(((s0.slider != undefined)))) {
var width = ($f.sprite_get_width.call(s0,(337/*spr_ui_slider*/)) - 10);
if ($t(((mx > 0)))) {
if ($t(((mx != s0.slider_x)))) { s0.slider_change = 1; }
var v = $f.clamp.call(s0,(((mx - s0.slider_x)) / width),0,1);
if ($t(((s0.slider.value != v)))) {
$F.s_play.call(s0,(194/*s_scroll*/),(v + 0.33));
s0.slider.value = v;
}
}
if ($t(((!($t($f.mouse_check_button.call(s0,(1)))))))) { s0.slider_change = 2; }
}
s0.gamemode_scale = $f.lerp.call(s0,s0.gamemode_scale,0,0.33);
if ($t(((s0.pointed_item != (-(1)))))) { s0.pointed_item_last = s0.pointed_item; }
if ($t(((any != undefined)))) {
var opt = any;
if ($t((((opt.type == "gamemode") && (opt.gamemode <= $f.sprite_get_number.call(s0,(21/*ui_gamemode*/))))))) {
var s = (0.33 * s0.gamemode_scale);
if ($t(((s0.gamemode_last != opt.gamemode)))) {
if ($t(((opt.gamemode == 2)))) {
if ($t(((((!($t($f.audio_is_playing.call(s0,(112/*s_groan_1*/))))) && (!($t($f.audio_is_playing.call(s0,(113/*s_groan_2*/)))))) && (!($t($f.audio_is_playing.call(s0,(114/*s_groan_3*/))))))))) { $F.s_play.call(s0,$f.choose.call(s0,(112/*s_groan_1*/),(113/*s_groan_2*/),(114/*s_groan_3*/))); }
}
s0.gamemode_last = opt.gamemode;
s0.gamemode_scale = 0.56;
}
$f.draw_sprite_ext.call(s0,(21/*ui_gamemode*/),(opt.gamemode - 1),($G.view_width_val / 2),((($G.view_height_val / 2)) + 32),(1 + s),(1 - s),0,(16777215),1);
}
} else {
s0.gamemode_last = (-(1));
s0.pointed_item = (-(1));
}
s0.selected_option = any;
$f.draw_set_color.call(s0,(16777215));
$f.draw_set_halign.call(s0,(0));
$f.draw_set_valign.call(s0,(0));
if ($t(((!($t($f.mouse_check_button.call(s0,(1)))))))) { s0.wait = 0; }
for (var i = 0; (i < $f.array_length.call(s0,s0.options)); (i++)) {
if ($t(($F.__kbNumOk.call(s0) && $f.keyboard_check_pressed.call(s0,$f.ord.call(s0,(i + 1)))))) { s0.category_set(i); }
}
s0.back_pressed = false;
;
}
});
$EV("o_options","Other","12",function(){ const s0 = this;
{
$f.instance_destroy.call(s0);
}
});
$EV("o_options","Other","20",function(){ const s0 = this;
{
s0.option_category_begin((0));
if ($t((($G.savedLevel > 0)))) {
s0.option_element_create({type:"button",name:"gamePausedContinue",click:$bind(s0, function(){ const s0 = this;
{
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
$G.gameMode = (-(1));
$G.gamestarttimer = 1;
if ($t(((!($t($G.fastMode)))))) {
var gamestart = $f.audio_play_sound.call(s0,(233/*mus_lalala*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
}
}),description_get:$bind(s0, function(){ const s0 = this;
{
var levelOffset = $F.loc.call(s0,("stageName" + $f.string.call(s0,($G.savedLevel + 1))));
var loopOffset = $G.savedLoop;
if ($t((($G.savedLevel >= 12)))) {
levelOffset = $F.loc.call(s0,("stageName" + $f.string.call(s0,((($G.savedLevel % 12)) + 1))));
(loopOffset++);
}
if ($t(((loopOffset > 1)))) { loopOffset = ((", " + $F.loc.call(s0,"loop")) + $f.string.call(s0,loopOffset)); } else { loopOffset = ""; }
return (levelOffset + loopOffset);
}
})});
}
s0.option_elements_create({type:"category",name:"gamePausedNewRun",category:(2)},{type:"button",name:"gamePausedStats",click:$bind(s0, function(){ const s0 = this;
{
$oi(14).menu_mode = true;
}
})},{type:"category",name:"gamePausedSettings",category:(3)},{type:"button",name:"Download",description:"Download the local files",click:$bind(s0, function(){ const s0 = this;
{
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
$F.__portDownload.call(s0);
}
})});
s0.option_category_begin((1));
s0.option_elements_create({type:"button",name:"gamePausedContinue",click:$bind(s0, function(){ const s0 = this;
{
$F.scr_game_unpause.call(s0);
}
})},{type:"category",name:"gamePausedSettings",category:(3)},{type:"button",name:"gamePausedRestart",hold:true,description:"gamePausedDescriptionRestart",click:$bind(s0, function(){ const s0 = this;
{
$G.superrestart = true;
($G.gameendtimer++);
$F.s_play.call(s0,(214/*s_gameend*/));
}
})},{type:"button",name:"gamePausedQuit",hold:true,description:"gamePausedDescriptionQuitToMenu",click:$bind(s0, function(){ const s0 = this;
{
($G.gameendtimer++);
$F.s_play.call(s0,(214/*s_gameend*/));
}
})});
s0.option_category_begin((2));
s0.option_elements_create({type:"gamemode",name:"gameMode1",gamemode:1,sound:(207/*s_choosebigcard*/)},{type:"gamemode",name:"gameMode2",gamemode:2,sound:(207/*s_choosebigcard*/),condition:$bind(s0, function(arg0){ const s0 = this;
{
return $oi(14).hardmodeUnlocked[$G.fState];
}
}),description_get:$bind(s0, function(){ const s0 = this;
{
if ($t(($oi(14).hardmodeUnlocked[$G.fState]))) { return "gameMode2Description"; }
return "gameMode2DescriptionLocked";
}
})},{type:"gamemode",name:"gameMode3",gamemode:3,condition:$bind(s0, function(arg0){ const s0 = this;
{
return $oi(14).challengesUnlocked[$G.fState];
}
}),description_get:$bind(s0, function(){ const s0 = this;
{
if ($t(($oi(14).challengesUnlocked[$G.fState]))) { return "gameMode3Description"; }
return "gameMode3DescriptionLocked";
}
})},{type:"back"});
s0.option_category_begin((3));
s0.option_elements_create({type:"category",name:"Keybinds",category:(7),description:"Customize your keys"},{type:"category",name:"menuCategoryAudio",category:(4)},{type:"category",name:"menuCategoryVideo",category:(5)},{type:"category",name:"menuCategoryGame",category:(6)},{type:"back"});
s0.option_category_begin((4));
s0.option_elements_create({type:"slider",name:"gameSettingMusic",key:"*volumeMusic"},{type:"slider",name:"gameSettingSound",key:"*volumeSound"},{type:"switch",name:"gameSettingMusicSpeed",key:"*musicSpeed",states:["gameSettingMusicSpeed1","gameSettingMusicSpeed2"],click_post:$bind(s0, function(arg0){ const s0 = this;
{
$F.s_play.call(s0,($t(arg0.value) ? (62/*s_speed_decrease*/) : (61/*s_speed_increase*/)));
}
})},{type:"back"});
s0.option_category_begin((5));
s0.option_elements_create({type:"switch",name:"gameSettingFlashingEffects",key:"*flashingEffects"},{type:"switch",name:"gameSettingFullscreen",key:"*fullscreen",desktop_only:true,description:"gameSettingDescriptionFullscreen"},{type:"switch",name:"Debug Mode",key:"*devMode",description:"Displays debugging info"},{type:"back"});
s0.option_category_begin((6));
var lang_list = [];
for (var i = 0; (i < $f.ds_list_size.call(s0,$G.languages)); (i++)) { $f.array_push.call(s0,lang_list,$f.ds_list_find_value.call(s0,$G.languages,i)); }
s0.option_elements_create({type:"switch",name:"gameSettingFastMode",key:"*fastMode",click_post:$bind(s0, function(arg0){ const s0 = this;
{
$F.s_play.call(s0,($t(arg0.value) ? (61/*s_speed_increase*/) : (62/*s_speed_decrease*/)));
}
})},{type:"switch",name:"gameSettingAutoPause",key:"*autoPause"},{type:"switch",name:"gameSettingCardLayout",key:"*cardStyle",mobile_only:true,states:["gameSettingCardLayout1","gameSettingCardLayout2"]},{type:"switch",name:"gameSettingPillPreview",key:"*pillPreview",description:"gameSettingPillPreviewDesc"},{type:"switch",name:"Trackpad Friendly",key:"*trackpadFriendly",description:"Collects sun when your cursor is in range"},{type:"list",name:"gameSettingLanguage",key:"*language",list:lang_list,value_get:$bind(s0, function(arg0){ const s0 = this;
{
return $F.loc_lang.call(s0,arg0.value,"languageName");
}
}),click_post:$bind(s0, function(arg0){ const s0 = this;
{
if ($t(((arg0.value == "ru")))) { $F.s_play.call(s0,(212/*s_lang_rus*/),1.2); } else { if ($t(((arg0.value == "en")))) { $F.s_play.call(s0,(11/*s_bbf_explosion*/)); } }
}
})},{type:"back"});
s0.option_category_begin((7));
s0.option_elements_create.apply(s0,$F.__kbElements.call(s0).concat([{type:"back"},{type:"button",name:"Set to default"}]));
$F.__kbFixRow.call(s0);
s0.option_category_end();
;
}
});
$EV("o_overgame","CleanUp","0",function(){ const s0 = this;
{
$f.ds_list_destroy.call(s0,$G.instrectlist);
}
});
$EV("o_overgame","Create","0",function(){ const s0 = this;
{
$f.randomize.call(s0);
$F.scr_convert_savefiles.call(s0);
$G.cursorx = 0;
$G.cursory = 0;
$G.version = "0.2.0.77 Alpha";
$G.fState = $F.load_data_global.call(s0,"fState",1);
$G.currentSaveFile = (("irule" + $f.string.call(s0,$G.fState)) + ".dat");
$G.currentRunFile = (("irule" + $f.string.call(s0,$G.fState)) + "Run.dat");
$G.is_mobile_val = ($B.os_type == (5));
$G.gamepad = false;
s0.previousLanguage = (-(1));
$F.scr_options_update.call(s0);
$G.settings = false;
$G.gameendtimer = 0;
$G.superrestart = false;
$G.gamestarttimer = (-(1));
$G.soundSocialTwitter = false;
$G.soundSocialDiscord = false;
($G.pauseSounds ??= [])[12] = false;
$G.fileSelectSound = false;
$G.restartTimer = 0;
$G.justRestarted = false;
$G.gameMode = 0;
$G.challengeType = 0;
$G.firstDeathEver = $F.load_data_global.call(s0,"firstDeathEver",true);
$G.time = 0;
if ($t(($F.parameter_get.call(s0,"-noupdatechecker")))) { $G.updateChecker = false; }
s0.locales_failed = 0;
$F.locales_load.call(s0);
$G.ingameBabies = 47;
$G.ingameBabyUnlocks = 18;
$G.ingameMonsters = 21;
$G.ingameItems1 = 23;
$G.ingameItem1Unlocks = 2;
$G.ingameItems2 = 9;
$G.ingameItem2Unlocks = 1;
$G.ingameActives = 17;
$G.ingameChallenges = 6;
$G.ingamePills = 6;
$G.ingameCurses = 5;
$G.savedLevel = 0;
$G.savedLoop = 1;
$f.draw_set_font.call(s0,(0/*heart_font*/));
$f.draw_set_halign.call(s0,(1));
$f.draw_set_valign.call(s0,(1));
s0.startTimer = 0;
s0.startMusic = 0;
s0.discl = $F.load_data_global.call(s0,"warning",0);
$G.GFX = false;
if ($t((($t($f.shader_is_compiled.call(s0,(0/*shBlackNWhite*/))) && $t($f.shader_is_compiled.call(s0,(1/*shNega*/))))))) {
$G.GFX = true;
s0.discl = 240;
}
s0.m_menu = (-(1));
if ($t(((s0.discl == 240)))) {
s0.m_menu = $f.audio_play_sound.call(s0,(232/*mus_menu*/),1,1);
$f.audio_sound_gain.call(s0,s0.m_menu,(($G.volumeMusic * ((1 - (($G.gamestarttimer / 90))))) * ((s0.startMusic / 60))),0);
$f.audio_sound_pitch.call(s0,s0.m_menu,1.066);
}
s0.rot = 0;
s0.rot2 = 0;
s0.rot3 = 0;
s0.scroll = 0;
s0.scroll2 = 0;
s0.soundscrollup = false;
s0.soundscrolldown = false;
s0.eraseData = 3;
s0.eraseDataShake = 0;
s0.eraseDataSound = 0;
s0.menu_mode = 0;
s0.image_speed = 0.05;
s0.loadPicOrig = ($f.irandom.call(s0,21) * 2);
s0.loadPic = s0.loadPicOrig;
s0.loadPicTimer = 0;
s0.loadPicScale = 0.9;
s0.dontShowLoadImage = false;
if ($t(($G.is_mobile_val))) { $G.version += " mb-15"; }
$G.versionBuild = $f.real.call(s0,$f.string_digits.call(s0,$G.version));
var updaterUrl = "https://raw.githubusercontent.com/Steviegt6/i-rule-storage/main/versions-manifest.json";
if ($t((($B.os_type == (5))))) { updaterUrl = "https://raw.githubusercontent.com/toarch7/torcherdev/main/pvzisaac.json"; }
s0.updateAvailable = 0;
s0.updateVersion = $G.version;
s0.updateDownloadUrl = "https://doctorhummer.itch.io/irule";
s0.updateChecker = (-(1));
if ($t(($G.updateChecker))) { s0.updateChecker = $f.http_get.call(s0,updaterUrl); }
s0.updatetextalpha = 0.01;
s0.hasgamestate = 0;
$G.firstLaunch = false;
for (s0.i = 2; (s0.i < $G.ingameBabies); s0.i += 1) { (s0.unlockedbaby ??= [])[s0.i] = true; }
for (s0.i = 0; (s0.i < $G.ingameItems1); s0.i += 1) { (s0.unlockedItem1 ??= [])[s0.i] = true; }
for (s0.i = 0; (s0.i < $G.ingameItems2); s0.i += 1) { (s0.unlockedItem2 ??= [])[s0.i] = true; }
s0.show_logo = true;
s0.achievements = 0;
s0.chScroll = 0;
s0.bestScroll = 0;
s0.bestImage = 0;
s0.achBoop = 0;
s0.isaacBoop = 0;
s0.overallUnlocks = ((((((((($G.ingameBabyUnlocks + $G.ingameItem1Unlocks) + $G.ingameItem2Unlocks) + $G.ingameChallenges) + (($G.ingameBabies - 6))) + $G.ingameItems1) + $G.ingameItems2) + $G.ingameActives) + (($G.ingameMonsters - 2))) + 2);
(s0.unlockedbaby ??= [])[1] = false;
for (s0.i = 2; (s0.i < 6); s0.i += 1) { (s0.unlockedbabydescription ??= [])[s0.i] = true; }
for (s0.j = 1; (s0.j < 4); s0.j += 1) { $F.load_progress.call(s0,s0.j); }
$F.load_progress.call(s0,$G.fState,true);
$F.scrViewSet.call(s0);
$G.console = false;
if ($t(((($t(false) || $t($F.parameter_get.call(s0,"--console"))) || $t($F.parameter_get.call(s0,"-console")))))) {
$F.instance_create.call(s0,0,0,(1/*o_console*/));
$F.print_color.call(s0,(("I.RULE " + $G.version) + " debug console"),16777215);
$G.console = true;
}
s0.old_width = $f.window_get_width.call(s0);
s0.old_height = $f.window_get_height.call(s0);
if ($t(($G.is_mobile_val))) {
$f.os_powersave_enable.call(s0,true);
$f.display_reset.call(s0,0,1);
}
$G.instrectlist = $f.ds_list_create.call(s0);
for (const s1 of $with(s0, ($F.instance_create.call(s0,0,0,(59/*o_options*/))))) {
s1.category_set((0));
s1.visible = false;
}
;
}
});
$EV("o_overgame","Draw","0",function(){ const s0 = this;
{
if ($t((s0.updateAvailable))) {
var a = s0.updatetextalpha;
if ($t(((s0.updatetextalpha <= 1)))) { s0.updatetextalpha *= 2; }
$f.draw_set_color.call(s0,(0));
$f.draw_rectangle.call(s0,0,0,$B.room_width,$B.room_height,0);
$f.draw_set_color.call(s0,(16777215));
$f.draw_set_valign.call(s0,(1));
var shittext = ((($F.loc.call(s0,"newUpdate1") + $f.string.call(s0,$G.version)) + " -> ") + $f.string.call(s0,s0.updateVersion));
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) - 120),$F.loc.call(s0,"goodNews"),65535,a);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) - 24),shittext,16777215,a);
$f.draw_set_valign.call(s0,(1));
var h = $f.string_height.call(s0,$f.string_hash_to_newline.call(s0,shittext));
var mx = $f.device_mouse_x.call(s0,0);
var my = $f.device_mouse_y.call(s0,0);
var tx = ($B.room_width / 2);
var ty = (((($B.room_height / 2)) + h) + 72);
var pointed = $f.point_in_rectangle.call(s0,mx,my,((tx - 96) - 72),(ty - 12),(((tx - 96)) + 72),(ty + 12));
$F.text.call(s0,((($B.room_width / 2)) - 96),(((($B.room_height / 2)) + h) + 64),$F.loc.call(s0,"newUpdate2"),($t(pointed) ? 65535 : 8421504),1);
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) && $t(pointed))))) {
$f.url_open.call(s0,s0.updateDownloadUrl);
$F.s_play.call(s0,(51/*s_teleportIn*/),0.8,1.1);
$f.instance_activate_all.call(s0);
s0.updateAvailable = 0;
}
pointed = $f.point_in_rectangle.call(s0,mx,my,(((tx + 96)) - 48),(ty - 12),((tx + 96) + 48),(ty + 12));
$F.text.call(s0,((($B.room_width / 2)) + 96),(((($B.room_height / 2)) + h) + 64),$F.loc.call(s0,"newUpdate3"),($t(pointed) ? 6641983 : 8421504),1);
if ($t((($t($f.mouse_check_button_pressed.call(s0,(1))) && $t(pointed))))) {
$F.s_play.call(s0,(214/*s_gameend*/),0.8,1.1);
$f.instance_activate_all.call(s0);
s0.updateAvailable = 0;
}
return;
}
if ($t((s0.locales_failed))) {
var shittext = (("Unexpected error happened:\n\nINCLUDED_FILES_LOAD_FAILED\n\nLooks like you have messed up extracting game files.\nYou should extract absolutely everything from the downloaded archive.\n\nIf this isn't the case, please visit our Discord server for help.\n\n\n\nTechnical information:\n\n*** STOP: 0x0000001 (0xc0000005 0x4420fa334 0x" + $f.string.call(s0,$f.round.call(s0,s0.get_timer))) + ")\n\n\nPRESS ENTER TO CONTINUE ANYWAY");
$f.draw_clear.call(s0,$f.make_color_rgb.call(s0,18,18,134));
$f.draw_set_color.call(s0,(16777215));
$f.draw_set_halign.call(s0,(0));
$f.draw_set_valign.call(s0,(0));
$f.draw_text.call(s0,6,4,shittext);
$f.draw_set_valign.call(s0,(1));
$f.draw_set_halign.call(s0,(1));
if ($t(($f.keyboard_check_pressed.call(s0,(13))))) { s0.locales_failed = 0; }
return;
}
if ($t((($t($f.instance_exists.call(s0,(5/*o_networking*/))) && ($B.room == (0/*r_menu*/)))))) { return; }
var menupressed = ($t($G.is_mobile_val) ? $f.mouse_check_button_released.call(s0,(1)) : $f.mouse_check_button_pressed.call(s0,(1)));
if ($t(((s0.achBoop > 0)))) { s0.achBoop -= 0.02; }
if ($t(((s0.isaacBoop > 0)))) { s0.isaacBoop -= 0.02; }
if ($t(((s0.eraseDataShake > 0)))) { s0.eraseDataShake -= 1; }
if ($t((($B.room == (0/*r_menu*/))))) {
var xoffset = ((($G.view_width_val - 640)) / 2);
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0);
s0.scroll += 0.25;
if ($t(((s0.scroll > 400)))) { s0.scroll = 0; }
s0.scroll2 += 0.5;
if ($t(((s0.scroll2 > 400)))) { s0.scroll2 = 0; }
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,xoffset,s0.scroll,1,1,0,(16777215),0.2);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,xoffset,(s0.scroll - 400),1,1,0,(16777215),0.2);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,(600 + xoffset),(s0.scroll2 + 400),(-(1)),(-(1)),0,(16777215),0.4);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),3,(600 + xoffset),(((s0.scroll2 + 400)) - 400),(-(1)),(-(1)),0,(16777215),0.4);
s0.rot += 0.05;
if ($t(((s0.rot > 360)))) { s0.rot = 0; }
s0.rot2 += 0.125;
if ($t(((s0.rot2 > 360)))) { s0.rot2 = 0; }
s0.rot3 += 0.25;
if ($t(((s0.rot3 > 360)))) { s0.rot3 = 0; }
$f.draw_sprite_ext.call(s0,(38/*ui_corona*/),0,($B.room_width / 2),(s0.y - 60),2.5,2.5,(240 + s0.rot),(255),0.125);
$f.draw_sprite_ext.call(s0,(38/*ui_corona*/),0,($B.room_width / 2),(s0.y - 60),2,2,(120 - s0.rot2),(4235519),0.33);
$f.draw_sprite_ext.call(s0,(38/*ui_corona*/),0,($B.room_width / 2),(s0.y - 60),1.33,1.3,(0 + s0.rot3),(65535),0.66);
if ($t((((s0.menu_mode == 0) && $t(s0.show_logo))))) {
var ang = (((0 - (((($B.room_width / 2)) * 0.0066)))) + (($G.cursorx * 0.0066)));
if ($t(($G.is_mobile_val))) { ang = ($f.device_get_tilt_y.call(s0) * 10); }
$f.draw_sprite_ext.call(s0,(39/*ui_logo*/),0,($B.room_width / 2),(s0.y + 70),1,1,ang,(16777215),0.88);
$f.draw_sprite_ext.call(s0,(40/*ui_hand1*/),s0.image_index,81,((s0.y + 60) + (($G.cursorx * 0.01))),1,1,(((0 - (((($B.room_width / 2)) * 0.0022)))) + (($G.cursorx * 0.0022))),(16777215),0.88);
$f.draw_sprite_ext.call(s0,(41/*ui_hand2*/),s0.image_index,($B.room_width - 81),((s0.y + 60) + (((($B.room_width - $G.cursorx)) * 0.01))),1,1,(((0 + (((($B.room_width / 2)) * 0.0022)))) - (($G.cursorx * 0.0022))),(16777215),0.88);
var xx = ($B.room_width / 2);
var yy = ((($B.room_height / 2)) - 61);
var txt = $F.loc.call(s0,"fileSelect");
$f.draw_set_halign.call(s0,(1));
if ($t(((!($t($G.settings)))))) {
if ($t(((((($G.cursorx > (((xx - (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) - 4))) && ($G.cursorx < (((xx + (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) + 4)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))))))) {
if ($t((((($G.fileSelectSound == false) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
$G.fileSelectSound = true;
$F.s_play.call(s0,(203/*snd_blip*/),1.4,1.4);
}
if ($t((((($t($f.mouse_check_button_pressed.call(s0,(1))) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0)) && (s0.menu_mode != 8))))) {
$F.s_play.call(s0,(195/*s_scroll_up*/),0.8,1);
s0.menu_mode = 8;
}
$F.text.call(s0,xx,(yy + 2),$F.loc.call(s0,"fileSelect"),65535,1);
} else {
$G.fileSelectSound = false;
$F.text.call(s0,xx,yy,txt,8421504,1);
}
} else {
$F.text.call(s0,xx,yy,$F.loc.call(s0,"gamePausedSettings"),8421504,1);
}
$f.draw_set_halign.call(s0,(1));
$F.scr_draw_social_buttons.call(s0);
}
if ($t(((((((s0.menu_mode == 1) || (s0.menu_mode == 2)) || (s0.menu_mode == 3)) || (s0.menu_mode == 4)) || (s0.menu_mode == 5))))) {
for (s0.pButt = 1; (s0.pButt < 7); (s0.pButt++)) {
var txt = $F.loc.call(s0,"gamePausedBack");
var xx = ((((($B.room_width / 2)) - 360)) + ((120 * s0.pButt)));
var yy = (((((($B.room_height / 2)) - 21)) + 120) + 20);
if ($t(((s0.pButt == 1)))) {
txt = $F.loc.call(s0,"gamePausedStats");
} else { if ($t(((s0.pButt == 2)))) {
txt = $F.loc.call(s0,"gamePausedAchievements");
} else { if ($t(((s0.pButt == 3)))) {
txt = $F.loc.call(s0,"gamePausedCollection");
} else { if ($t(((s0.pButt == 4)))) {
txt = $F.loc.call(s0,"gamePausedStuff");
} else { if ($t(((s0.pButt == 5)))) {
txt = $F.loc.call(s0,"gamePausedBestiary");
} else { if ($t(((s0.pButt == 6)))) {
xx = ($B.room_width / 2);
yy = (((((($B.room_height / 2)) - 21)) + 120) + 40);
} } } } } }
if ($t(((((($G.cursorx > (((xx - (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) - 4))) && ($G.cursorx < (((xx + (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) + 4)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))))))) {
if ($t((($G.pauseSounds[s0.pButt] == false)))) {
($G.pauseSounds ??= [])[s0.pButt] = true;
$F.s_play.call(s0,(203/*snd_blip*/),0.6000000000000001,0.6000000000000001);
}
if ($t(((($t(menupressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t(((s0.pButt < 6)))) {
$F.s_play.call(s0,(195/*s_scroll_up*/),0.8,1);
s0.menu_mode = s0.pButt;
s0.achievements = 0;
} else {
s0.achievements = 0;
s0.menu_mode = 0;
s0.eraseData = 3;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
}
}
$F.text.call(s0,xx,(yy + 2),txt,65535,1);
} else {
($G.pauseSounds ??= [])[s0.pButt] = false;
$F.text.call(s0,xx,yy,txt,16777215,1);
}
}
var startype2 = 0;
var shake = 0;
if ($t(((s0.eraseDataShake > 0)))) {
if ($t(((((s0.eraseDataShake % 4)) == 0)))) { shake = (s0.eraseDataShake * 0.025); } else { shake = (s0.eraseDataShake * (-(0.025))); }
}
if ($t(((((($G.cursorx > (($B.room_width - 48))) && ($G.cursorx < $B.room_width)) && ($G.cursory > (($B.room_height - 48)))) && ($G.cursory < $B.room_height))))) {
if ($t(((s0.eraseDataSound == false)))) {
s0.eraseDataSound = true;
s0.eraseDataShake = 30;
$F.s_play.call(s0,(208/*s_chooseD6*/),0.8,1);
}
startype2 = s0.eraseData;
if ($t(((($t(menupressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
$F.s_play.call(s0,(209/*s_useD6*/),1,1);
$F.s_play.call(s0,(11/*s_bbf_explosion*/),1,1);
s0.eraseDataShake = 60;
if ($t(((s0.eraseData == 1)))) {
$G.json_data_cache = {};
$G.json_file_changed = {};
$F.json_delete.call(s0,$G.currentSaveFile);
$F.json_delete.call(s0,$G.currentRunFile);
$f.game_restart.call(s0);
}
s0.eraseData -= 1;
}
$F.text.call(s0,($B.room_width / 2),($B.room_height - 13),((($F.loc.call(s0,"eraseAllData") + "(") + $f.string.call(s0,s0.eraseData)) + ")"),8421504,1);
} else {
s0.eraseDataSound = false;
}
$f.draw_sprite_ext.call(s0,(54/*trashcan*/),(0 + startype2),((($B.room_width - 24)) + shake),($B.room_height - 24),1,1,0,(16777215),1);
if ($t(((s0.menu_mode == 1)))) {
$F.drawStatues.call(s0,0,($B.room_width / 2),((($B.room_height / 2)) - 45),0.8,1,(($F.loc.call(s0,"statsUnlockedContent") + $f.string.call(s0,s0.calculatedProgress[$G.fState])) + "%"),true);
$F.drawStatues.call(s0,6,((($B.room_width / 2)) - 90),((($B.room_height / 2)) - 31),1,1.066,($F.loc.call(s0,"statsDeaths") + $f.string.call(s0,$G.deaths)),true);
if ($t((($G.usedPills > 0)))) { $F.drawStatues.call(s0,3,((($B.room_width / 2)) - 180),((($B.room_height / 2)) - 18),1,1.15,($F.loc.call(s0,"statsUsedPills") + $f.string.call(s0,$G.usedPills)),true); }
if ($t((($G.killedEnemies > 0)))) { $F.drawStatues.call(s0,1,((($B.room_width / 2)) - 270),((($B.room_height / 2)) + 31),1.33,1.5,($F.loc.call(s0,"statsKilledEnemies") + $f.string.call(s0,$G.killedEnemies)),true); }
if ($t(((s0.loopRecord > 0)))) { $F.drawStatues.call(s0,4,($B.room_width / 2),((($B.room_height / 2)) - 130),1,1,($F.loc.call(s0,"loopRecords") + $f.string.call(s0,s0.loopRecord)),false); }
if ($t(((s0.enemykillcount[19] > 0)))) { $F.drawStatues.call(s0,7,((($B.room_width / 2)) + 90),((($B.room_height / 2)) - 31),1,1.066,($F.loc.call(s0,"statsMiddleHorn") + $f.string.call(s0,s0.enemykillcount[19])),true); }
if ($t(((s0.enemykillcount[17] > 0)))) { $F.drawStatues.call(s0,5,((($B.room_width / 2)) + 180),((($B.room_height / 2)) - 18),1,1.15,($F.loc.call(s0,"statsRagdoll") + $f.string.call(s0,s0.enemykillcount[17])),true); }
if ($t(((s0.enemykillcount[15] > 0)))) { $F.drawStatues.call(s0,2,((($B.room_width / 2)) + 270),((($B.room_height / 2)) + 31),1.33,1.5,($F.loc.call(s0,"statsGigaPlum") + $f.string.call(s0,s0.enemykillcount[15])),true); }
}
if ($t(((s0.menu_mode == 2)))) {
s0.i = (0 + s0.achievements);
while ($t(((s0.i < ((3 + s0.achievements)))))) {
$F.drawAchievement.call(s0,s0.i,(55 + ((((s0.i - s0.achievements)) * 90))));
(s0.i++);
}
if ($t((($t($f.mouse_wheel_up.call(s0)) && (s0.achievements > 0))))) {
s0.achBoop = 0.1;
s0.achievements -= 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
if ($t((($t($f.mouse_wheel_down.call(s0)) && (((3 + s0.achievements)) < ((($G.ingameBabyUnlocks + $G.ingameItem1Unlocks) + $G.ingameItem2Unlocks))))))) {
s0.achBoop = 0.1;
s0.achievements += 1;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
}
if ($t(((s0.achievements > 0)))) {
var scrollt = 0;
s0.scrlx = ($B.room_width / 2);
s0.scrly = ((($B.room_height / 2)) - 164);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrollup == false)))) {
s0.soundscrollup = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t(menupressed) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.achBoop = 0.1;
s0.achievements -= 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),0.9,0.9);
}
scrollt = 1;
} else {
s0.soundscrollup = false;
}
$f.draw_sprite_ext.call(s0,(26/*ui_babies_scroll*/),(0 + scrollt),s0.scrlx,s0.scrly,1,1,0,(16777215),1);
}
if ($t(((((3 + s0.achievements)) < ((($G.ingameBabyUnlocks + $G.ingameItem1Unlocks) + $G.ingameItem2Unlocks)))))) {
var scrollt = 0;
s0.scrlx = ($B.room_width / 2);
s0.scrly = ((($B.room_height / 2)) + 93);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrolldown == false)))) {
s0.soundscrolldown = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t(menupressed) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.achBoop = 0.1;
s0.achievements += 1;
$F.s_play.call(s0,(196/*s_scroll_down*/),0.9,0.9);
}
scrollt = 1;
} else {
s0.soundscrolldown = false;
}
$f.draw_sprite_ext.call(s0,(26/*ui_babies_scroll*/),(2 + scrollt),s0.scrlx,s0.scrly,1,1,0,(16777215),1);
}
$F.text.call(s0,($B.room_width - 30),15,(($f.string.call(s0,s0.achievementUnlocked[$G.fState]) + "/") + $f.string.call(s0,(($G.ingameBabyUnlocks + $G.ingameItem1Unlocks) + $G.ingameItem2Unlocks))),16777215,1);
if ($t((((($t(((((($G.cursorx > (((($B.room_width / 2)) - 150))) && ($G.cursorx < (((($B.room_width / 2)) + 150)))) && ($G.cursory > 13)) && ($G.cursory < 97)))) || $t(((((($G.cursorx > (((($B.room_width / 2)) - 150))) && ($G.cursorx < (((($B.room_width / 2)) + 150)))) && ($G.cursory > 103)) && ($G.cursory < 187))))) || $t(((((($G.cursorx > (((($B.room_width / 2)) - 150))) && ($G.cursorx < (((($B.room_width / 2)) + 150)))) && ($G.cursory > 193)) && ($G.cursory < 277))))) || $t(((((($G.cursorx > (($B.room_width - 48))) && ($G.cursorx < $B.room_width)) && ($G.cursory > (($B.room_height - 48)))) && ($G.cursory < $B.room_height)))))))) {

} else { if ($t(((s0.achievements == 0)))) {
$F.text.call(s0,($B.room_width / 2),($B.room_height - 13),$F.loc.call(s0,"gamePausedDescriptionAchievements"),8421504,1);
} }
}
if ($t(((s0.menu_mode == 3)))) {
var col = 0;
var row = 0;
for (s0.i = 2; (s0.i < $G.ingameBabies); s0.i += 1) {
var xx = ((((($B.room_width / 2)) - 293)) + col);
var yy = (27 + row);
var sc = 1;
$f.draw_sprite_ext.call(s0,(1/*s_white*/),0,xx,yy,1,1,0,(16777215),0.2);
var txt = $F.loc.call(s0,("cardName" + $f.string.call(s0,s0.i)));
if ($t(((!($t(s0.unlockedbabydescription[s0.i])))))) { txt = $F.loc.call(s0,"unknown"); }
if ($t(((!($t(s0.unlockedbaby[s0.i])))))) { txt = "???"; }
var txt2 = $F.loc.call(s0,("cardDescription" + $f.string.call(s0,s0.i)));
if ($t(((!($t(s0.unlockedbabydescription[s0.i])))))) { txt2 = $F.loc.call(s0,"wasntEncountered"); }
if ($t(((!($t(s0.unlockedbaby[s0.i])))))) { txt2 = "???"; }
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
$f.draw_sprite_ext.call(s0,(1/*s_white*/),0,xx,yy,1,1,0,(16777215),1);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) + 84),txt,16777215,1);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) + 100),txt2,8421504,1);
} else {
sc = 0.95;
}
if ($t((((!($t(s0.unlockedbabydescription[s0.i]))) || (!($t(s0.unlockedbaby[s0.i]))))))) { $f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(s0.i - 1),xx,yy,1,1,0,(0),1); } else { $f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(s0.i - 1),xx,yy,sc,sc,0,(16777215),1); }
col += 45;
if ($t(((col >= 585)))) {
col = 0;
row += 45;
}
}
$F.text.call(s0,($B.room_width - 30),15,(($f.string.call(s0,(s0.calculatedBabies[$G.fState] + 4)) + "/") + $f.string.call(s0,($G.ingameBabies - 2))),16777215,1);
}
if ($t(((s0.menu_mode == 4)))) {
var col = 0;
var row = 0;
var i1 = $G.ingameItems1;
var i2 = $G.ingameItems2;
var iA = $G.ingameActives;
for (s0.i = 0; (s0.i < (((i1 + i2) + iA))); s0.i += 1) {
var xx = ((((($B.room_width / 2)) - 293)) + col);
var yy = (27 + row);
var sc = 1;
var color = 16777215;
$f.draw_sprite_ext.call(s0,(1/*s_white*/),0,xx,yy,1,1,0,(16777215),0.2);
var txt = "???";
if ($t(((((s0.i < i1) && $t(s0.unlockeditem1description[s0.i])) && $t(s0.unlockedItem1[s0.i]))))) { txt = $F.loc.call(s0,("it1name" + $f.string.call(s0,s0.i))); }
if ($t((((((s0.i >= i1) && (s0.i < ((i1 + i2)))) && $t(s0.unlockeditem2description[(s0.i - i1)])) && $t(s0.unlockedItem2[(s0.i - i1)]))))) {
txt = $F.loc.call(s0,("it2name" + $f.string.call(s0,(s0.i - i1))));
color = $f.make_colour_rgb.call(s0,216,47,47);
}
if ($t((((s0.i >= ((i1 + i2))) && $t(s0.unlockeditemActivedescription[((s0.i - i1) - i2)]))))) { txt = $F.loc.call(s0,("itActiveName" + $f.string.call(s0,((s0.i - i1) - i2)))); }
var txt2 = "???";
if ($t(((((s0.i < i1) && $t(s0.unlockeditem1description[s0.i])) && $t(s0.unlockedItem1[s0.i]))))) {
txt2 = $F.loc.call(s0,("it1description" + $f.string.call(s0,s0.i)));
if ($t((((s0.i == 19) && $t($G.is_mobile_val))))) { txt2 = $F.loc.call(s0,"it1description19A"); }
}
if ($t((((((s0.i >= i1) && (s0.i < ((i1 + i2)))) && $t(s0.unlockeditem2description[(s0.i - i1)])) && $t(s0.unlockedItem2[(s0.i - i1)]))))) { txt2 = $F.loc.call(s0,("it2description" + $f.string.call(s0,(s0.i - i1)))); }
if ($t((((s0.i >= ((i1 + i2))) && $t(s0.unlockeditemActivedescription[((s0.i - i1) - i2)]))))) { txt2 = $F.loc.call(s0,("itActiveDescription" + $f.string.call(s0,((s0.i - i1) - i2)))); }
var picture = (5/*ui_item_tier1*/);
if ($t(((s0.i < i1)))) { picture = (5/*ui_item_tier1*/); }
if ($t((((s0.i >= i1) && (s0.i < ((i1 + i2))))))) { picture = (6/*ui_item_tier2*/); }
if ($t(((s0.i >= ((i1 + i2)))))) { picture = (7/*ui_item_active*/); }
var index = 0;
if ($t(((s0.i < i1)))) { index = s0.i; }
if ($t((((s0.i >= i1) && (s0.i < ((i1 + i2))))))) { index = (s0.i - i1); }
if ($t(((s0.i >= ((i1 + i2)))))) { index = ((s0.i - i1) - i2); }
if ($t(((((($G.cursorx > xx) && ($G.cursorx < ((xx + 45)))) && ($G.cursory > yy)) && ($G.cursory < ((yy + 45))))))) {
$f.draw_sprite_ext.call(s0,(1/*s_white*/),0,xx,yy,1,1,0,(16777215),1);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) + 84),txt,color,1);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) + 100),txt2,8421504,1);
} else {
sc = 0.95;
}
if ($t(((($t((((s0.i < i1) && $t((((!($t(s0.unlockeditem1description[s0.i]))) || (!($t(s0.unlockedItem1[s0.i]))))))))) || $t(((((s0.i >= i1) && (s0.i < ((i1 + i2)))) && $t((((!($t(s0.unlockeditem2description[(s0.i - i1)]))) || (!($t(s0.unlockedItem2[(s0.i - i1)])))))))))) || $t((((s0.i >= ((i1 + i2))) && (!($t(s0.unlockeditemActivedescription[((s0.i - i1) - i2)])))))))))) { $f.draw_sprite_ext.call(s0,picture,index,(xx + ((((s0.i >= ((i1 + i2)))) * 22))),(yy + ((((s0.i >= ((i1 + i2)))) * 22))),sc,sc,0,(0),1); } else { $f.draw_sprite_ext.call(s0,picture,index,(xx + ((((s0.i >= ((i1 + i2)))) * 22))),(yy + ((((s0.i >= ((i1 + i2)))) * 22))),sc,sc,0,(16777215),1); }
col += 45;
if ($t(((col >= 585)))) {
col = 0;
row += 45;
}
}
$F.text.call(s0,($B.room_width - 30),15,(($f.string.call(s0,s0.calculatedItems[$G.fState]) + "/") + $f.string.call(s0,(($G.ingameItems1 + $G.ingameItems2) + $G.ingameActives))),16777215,1);
}
if ($t(((s0.menu_mode == 5)))) {
var col = 0;
var row = 0;
for (s0.i = s0.bestScroll; (s0.i < $f.clamp.call(s0,(10 + s0.bestScroll),s0.bestScroll,$G.ingameMonsters)); s0.i += 1) {
var xx = ((((($B.room_width / 2)) - 270)) + col);
var yy = (75 + row);
var sc = 1;
var txt = $F.loc.call(s0,("enemyName" + $f.string.call(s0,s0.i)));
if ($t(((!($t(s0.unlockedenemydescription[s0.i])))))) { txt = "???"; }
var txt2 = $F.loc.call(s0,("enemyDescription" + $f.string.call(s0,s0.i)));
if ($t(((!($t(s0.unlockedenemydescription[s0.i])))))) { txt2 = $F.loc.call(s0,"wasntEncountered"); }
if ($t((s0.unlockedenemydescription[s0.i]))) {
if ($t(((((($G.cursorx > ((xx - 16))) && ($G.cursorx < ((xx + 61)))) && ($G.cursory > ((yy - 11)))) && ($G.cursory < ((yy + 66))))))) {
$f.draw_sprite_ext.call(s0,(33/*ui_back_bigcard*/),1,xx,yy,1,1,0,(16777215),1);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) + 84),txt,16777215,1);
$F.text.call(s0,($B.room_width / 2),((($B.room_height / 2)) + 100),txt2,8421504,1);
var enemySprite = $f.asset_get_index.call(s0,($f.object_get_name.call(s0,$F.get_enemy_from_type.call(s0,s0.i)) + "_idle"));
if ($t(((enemySprite == (-(1)))))) { enemySprite = $f.asset_get_index.call(s0,($f.object_get_name.call(s0,$F.get_enemy_from_type.call(s0,s0.i)) + "_ingame")); }
var mscale = $F.get_enemy_drawing_data.call(s0,enemySprite,"scale");
var ispeed = $F.get_enemy_drawing_data.call(s0,enemySprite,"speed");
$f.draw_sprite_ext.call(s0,(34/*ui_biglight*/),1,((($B.room_width / 2)) + 220),0,1.1,1.18,0,(65535),1);
$f.draw_sprite_ext.call(s0,(34/*ui_biglight*/),0,((($B.room_width / 2)) + 220),0,1.2,1.2,0,(65535),0.25);
$f.draw_sprite_ext.call(s0,enemySprite,s0.bestImage,((($B.room_width / 2)) + 220),($B.room_height / 2),mscale,mscale,0,s0.image_blend,1);
$F.text.call(s0,((($B.room_width / 2)) + 220),((($B.room_height / 2)) + 30),($F.loc.call(s0,"statsKillCount") + $f.string.call(s0,s0.enemykillcount[s0.i])),8421504,1);
if ($t(((s0.bestImage <= $f.sprite_get_number.call(s0,enemySprite))))) { s0.bestImage += ((0.1 * ispeed)); } else { s0.bestImage = 0; }
} else {
$f.draw_sprite_ext.call(s0,(33/*ui_back_bigcard*/),0,xx,yy,1,1,0,(16777215),1);
}
$f.draw_sprite_ext.call(s0,(267/*ui_bestiary*/),s0.i,xx,yy,1,1,0,(16777215),1);
} else {
$f.draw_sprite_ext.call(s0,(33/*ui_back_bigcard*/),4,xx,yy,1,1,0,(8421504),1);
}
col += 80;
if ($t(((col >= 400)))) {
col = 0;
row += 98;
}
}
if ($t((($t($f.mouse_wheel_up.call(s0)) && (s0.bestScroll > 0))))) {
s0.bestScroll -= 5;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
if ($t((($t($f.mouse_wheel_down.call(s0)) && (((5 + ((s0.bestScroll / 2)))) < (($G.ingameMonsters - 10))))))) {
s0.bestScroll += 5;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
}
if ($t(((s0.bestScroll > 0)))) {
var scrollt = 0;
s0.scrlx = ((($B.room_width / 2)) + 138);
s0.scrly = ((($B.room_height / 2)) - 128);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrollup == false)))) {
s0.soundscrollup = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t(menupressed) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.bestScroll -= 5;
$F.s_play.call(s0,(195/*s_scroll_up*/),0.9,0.9);
}
scrollt = 1;
} else {
s0.soundscrollup = false;
}
$f.draw_sprite_ext.call(s0,(26/*ui_babies_scroll*/),(0 + scrollt),s0.scrlx,s0.scrly,1,1,0,(16777215),1);
}
if ($t(((((5 + ((s0.bestScroll / 2)))) < (($G.ingameMonsters - 10)))))) {
var scrollt = 0;
s0.scrlx = ((($B.room_width / 2)) + 138);
s0.scrly = ((($B.room_height / 2)) + 69);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrolldown == false)))) {
s0.soundscrolldown = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t(menupressed) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.bestScroll += 5;
$F.s_play.call(s0,(196/*s_scroll_down*/),0.9,0.9);
}
scrollt = 1;
} else {
s0.soundscrolldown = false;
}
$f.draw_sprite_ext.call(s0,(26/*ui_babies_scroll*/),(2 + scrollt),s0.scrlx,s0.scrly,1,1,0,(16777215),1);
}
$F.text.call(s0,($B.room_width - 30),15,(($f.string.call(s0,(s0.calculatedMonsters[$G.fState] + 2)) + "/") + $f.string.call(s0,$G.ingameMonsters)),16777215,1);
}
}
if ($t((((s0.menu_mode == 6) && $t(false))))) {
for (s0.pButt = 1; (s0.pButt < 5); (s0.pButt++)) {
var xx = ($B.room_width / 2);
var yy = (((((($B.room_height / 2)) - 21)) + 80) + ((20 * s0.pButt)));
var txt = $F.loc.call(s0,"gamePausedBack");
var txt2 = "";
var txtColor = 16777215;
if ($t((($t((((s0.pButt == 2) && (!($t(s0.hardmodeUnlocked[$G.fState])))))) || $t((((s0.pButt == 3) && (!($t(s0.challengesUnlocked[$G.fState])))))))))) { txtColor = 4210752; }
if ($t((((s0.pButt == 2) && $t(s0.hardmodeUnlocked[$G.fState]))))) { txtColor = $f.make_colour_rgb.call(s0,216,47,47); }
if ($t(((s0.pButt == 1)))) {
txt = $F.loc.call(s0,"gameMode1");
txt2 = $F.loc.call(s0,"gameMode1Description");
}
if ($t(((s0.pButt == 2)))) {
txt = $F.loc.call(s0,"gameMode2");
txt2 = $F.loc.call(s0,"gameMode2Description");
if ($t(((!($t(s0.hardmodeUnlocked[$G.fState])))))) { txt2 = $F.loc.call(s0,"gameMode2DescriptionLocked"); }
}
if ($t(((s0.pButt == 3)))) {
txt = $F.loc.call(s0,"gameMode3");
txt2 = $F.loc.call(s0,"gameMode3Description");
if ($t(((!($t(s0.challengesUnlocked[$G.fState])))))) { txt2 = $F.loc.call(s0,"gameMode3DescriptionLocked"); }
}
if ($t(((((($G.cursorx > (((xx - (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) - 4))) && ($G.cursorx < (((xx + (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) + 4)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))))))) {
if ($t(((((txtColor != 4210752) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t((($G.pauseSounds[s0.pButt] == false)))) {
($G.pauseSounds ??= [])[s0.pButt] = true;
s0.isaacBoop = 0.1;
if ($t((((((s0.pButt == 2) && (!($t($f.audio_is_playing.call(s0,(112/*s_groan_1*/)))))) && (!($t($f.audio_is_playing.call(s0,(113/*s_groan_2*/)))))) && (!($t($f.audio_is_playing.call(s0,(114/*s_groan_3*/))))))))) { $F.s_play.call(s0,$f.choose.call(s0,(112/*s_groan_1*/),(113/*s_groan_2*/),(114/*s_groan_3*/)),0.7,1.1); }
$F.s_play.call(s0,(203/*snd_blip*/),(1.3 - ((s0.pButt * 0.1))),(1.3 - ((s0.pButt * 0.1))));
}
}
if ($t(((($t(menupressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t(((s0.pButt == 1)))) {
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
if ($t(((!($t($G.fastMode)))))) {
var gamestart = $f.audio_play_sound.call(s0,(233/*mus_lalala*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
$F.json_delete.call(s0,$G.currentRunFile);
$G.gameMode = 0;
$G.gamestarttimer = 1;
}
if ($t(((s0.pButt == 2)))) {
if ($t((s0.hardmodeUnlocked[$G.fState]))) {
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
if ($t(((!($t($G.fastMode)))))) {
var gamestart = $f.audio_play_sound.call(s0,(233/*mus_lalala*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
$F.json_delete.call(s0,$G.currentRunFile);
$G.gamestarttimer = 1;
$G.gameMode = 1;
} else {
$F.s_play.call(s0,(197/*s_scroll_fail*/),1,1);
}
}
if ($t(((s0.pButt == 3)))) {
if ($t((s0.challengesUnlocked[$G.fState]))) {
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
s0.menu_mode = 7;
} else {
$F.s_play.call(s0,(197/*s_scroll_fail*/),1,1);
}
}
if ($t(((s0.pButt == 4)))) {
s0.menu_mode = 0;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
}
}
$F.text.call(s0,($B.room_width / 2),($B.room_height - 13),txt2,8421504,1);
if ($t(((txtColor != 4210752)))) { $F.text.call(s0,xx,(yy + 2),txt,65535,1); } else { $F.text.call(s0,xx,yy,txt,txtColor,1); }
var skullOffset = ((($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2)) + 13);
if ($t(((s0.pButt == 1)))) { $f.draw_sprite_ext.call(s0,(21/*ui_gamemode*/),0,($B.room_width / 2),((((($B.room_height / 2)) - 21)) + 75),(1 + ((s0.isaacBoop * 0.5))),(1 - s0.isaacBoop),0,(16777215),1); }
if ($t(((s0.pButt == 2)))) {
if ($t((s0.hardmodeUnlocked[$G.fState]))) { $f.draw_sprite_ext.call(s0,(21/*ui_gamemode*/),1,($B.room_width / 2),((((($B.room_height / 2)) - 21)) + 75),(1 + ((s0.isaacBoop * 0.5))),(1 - s0.isaacBoop),0,(16777215),1); }
}
if ($t(((s0.pButt == 1)))) {
$f.draw_sprite.call(s0,(23/*ui_wave_skull*/),0,(xx - skullOffset),(yy + 2.5));
$f.draw_sprite.call(s0,(23/*ui_wave_skull*/),0,(xx + skullOffset),(yy + 2.5));
}
if ($t((((s0.pButt == 2) && $t(s0.hardmodeUnlocked[$G.fState]))))) {
$f.draw_sprite.call(s0,(23/*ui_wave_skull*/),1,(xx - skullOffset),(yy + 2.5));
$f.draw_sprite.call(s0,(23/*ui_wave_skull*/),1,(xx + skullOffset),(yy + 2.5));
}
} else {
($G.pauseSounds ??= [])[s0.pButt] = false;
$F.text.call(s0,xx,yy,txt,txtColor,1);
}
}
}
if ($t(((s0.menu_mode == 7)))) {
s0.pButt = (1 + s0.chScroll);
while ($t(((s0.pButt < ((6 + s0.chScroll)))))) {
var xx = ($B.room_width / 2);
var yy = ((((($B.room_height / 2)) - 21)) + 160);
var txt = $F.loc.call(s0,"gamePausedBack");
var txtColor = 16777215;
if ($t((((s0.completeChallenges[$G.fState] <= ((s0.pButt - 4))) && (s0.pButt < ((5 + s0.chScroll))))))) { txtColor = 4210752; }
var clickZone = (((($G.cursorx > (((xx - (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) - 4))) && ($G.cursorx < (((xx + (($f.string_width.call(s0,$f.string_hash_to_newline.call(s0,txt)) / 2))) + 4)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))));
if ($t(((s0.pButt < ((5 + s0.chScroll)))))) {
yy = (58 + (((((s0.pButt - 1) - s0.chScroll)) * 61)));
if ($t(((txtColor != 4210752)))) { txt = $F.loc.call(s0,("challenges" + $f.string.call(s0,s0.pButt))); } else { txt = $F.loc.call(s0,"challengeLocked"); }
clickZone = (((($G.cursorx > ((xx - 150))) && ($G.cursorx < ((xx + 150)))) && ($G.cursory > ((yy - 22)))) && ($G.cursory < ((yy + 30))));
}
if ($t((($t(clickZone) && (txtColor != 4210752))))) {
if ($t(((($G.gameendtimer == 0) && ($G.gamestarttimer == 0))))) {
if ($t((($G.pauseSounds[s0.pButt] == false)))) {
($G.pauseSounds ??= [])[s0.pButt] = true;
$F.s_play.call(s0,(203/*snd_blip*/),(1.3 - ((s0.pButt * 0.1))),(1.3 - ((s0.pButt * 0.1))));
}
}
if ($t(((($t(menupressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t(((s0.pButt < ((5 + s0.chScroll)))))) {
$F.s_play.call(s0,(207/*s_choosebigcard*/),1.2,1.2);
$G.gameMode = 2;
$G.challengeType = s0.pButt;
$G.gamestarttimer = 1;
if ($t(((!($t($G.fastMode)))))) {
var gamestart = $f.audio_play_sound.call(s0,(233/*mus_lalala*/),1,0);
$f.audio_sound_gain.call(s0,gamestart,$G.volumeMusic,0);
}
} else {
s0.menu_mode = 0;
s0.chScroll = 0;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
}
}
txtColor = 65535;
} else {
($G.pauseSounds ??= [])[s0.pButt] = false;
}
if ($t(((s0.pButt < ((5 + s0.chScroll)))))) {
$f.draw_sprite_ext.call(s0,(45/*ui_challenges_back*/),0,xx,yy,1,1,0,txtColor,0.9);
if ($t(((txtColor != 4210752)))) {
$f.draw_sprite.call(s0,(44/*ui_challenges*/),(s0.pButt - 1),(xx - 124),yy);
if ($t((s0.challengeCompleted[s0.pButt]))) { $f.draw_sprite.call(s0,(47/*ui_challenges_trophy*/),0,(xx + 124),yy); } else { $f.draw_sprite.call(s0,(47/*ui_challenges_trophy*/),1,(xx + 124),yy); }
}
}
$F.text.call(s0,xx,(yy + (((((s0.pButt == ((5 + s0.chScroll))) && $t(clickZone))) * 2))),txt,txtColor,1);
(s0.pButt++);
}
if ($t((($t($f.mouse_wheel_up.call(s0)) && (s0.chScroll > 0))))) {
s0.chScroll -= 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
}
if ($t((($t($f.mouse_wheel_down.call(s0)) && (((4 + s0.chScroll)) < $G.ingameChallenges))))) {
s0.chScroll += 1;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
}
if ($t(((s0.chScroll > 0)))) {
var scrollt = 0;
s0.scrlx = ($B.room_width / 2);
s0.scrly = ((($B.room_height / 2)) - 164);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrollup == false)))) {
s0.soundscrollup = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t(menupressed) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.achBoop = 0.1;
s0.chScroll -= 1;
$F.s_play.call(s0,(195/*s_scroll_up*/),0.9,0.9);
}
scrollt = 1;
}
$f.draw_sprite_ext.call(s0,(26/*ui_babies_scroll*/),(0 + scrollt),s0.scrlx,s0.scrly,1,1,0,(16777215),1);
}
if ($t(((((4 + s0.chScroll)) < $G.ingameChallenges)))) {
var scrollt = 0;
s0.scrlx = ($B.room_width / 2);
s0.scrly = ((($B.room_height / 2)) + 101);
if ($t(((((($G.cursorx > ((s0.scrlx - 13))) && ($G.cursorx < ((s0.scrlx + 13)))) && ($G.cursory > ((s0.scrly - 9)))) && ($G.cursory < ((s0.scrly + 9))))))) {
if ($t(((s0.soundscrolldown == false)))) {
s0.soundscrolldown = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t(menupressed) || $t($f.mouse_check_button_pressed.call(s0,(2))))))) {
s0.achBoop = 0.1;
s0.chScroll += 1;
$F.s_play.call(s0,(196/*s_scroll_down*/),0.9,0.9);
}
scrollt = 1;
}
$f.draw_sprite_ext.call(s0,(26/*ui_babies_scroll*/),(2 + scrollt),s0.scrlx,s0.scrly,1,1,0,(16777215),1);
}
$F.text.call(s0,($B.room_width - 58),24,(($f.string.call(s0,s0.completeChallenges[$G.fState]) + "/") + $f.string.call(s0,$G.ingameChallenges)),16777215,1);
$f.draw_sprite.call(s0,(47/*ui_challenges_trophy*/),0,($B.room_width - 25),24);
}
if ($t(((s0.menu_mode == 8)))) {
for (s0.pButt = 1; (s0.pButt < 5); (s0.pButt++)) {
var xx = ($B.room_width / 2);
var yy = ((((($B.room_height / 2)) - 21)) + 160);
var txt = $F.loc.call(s0,"gamePausedBack");
if ($t(((s0.pButt < 4)))) { txt = (($F.loc.call(s0,"file") + " ") + $f.string.call(s0,s0.pButt)); }
var txtColor = 16777215;
if ($t((((s0.pButt < 4) && (s0.pButt != $G.fState))))) { txtColor = 4210752; }
var clickZone = (((($G.cursorx > ((xx - 60))) && ($G.cursorx < ((xx + 60)))) && ($G.cursory > ((yy - 10)))) && ($G.cursory < ((yy + 11))));
if ($t(((s0.pButt < 4)))) {
yy = (88 + ((((s0.pButt - 1)) * 61)));
clickZone = (((($G.cursorx > ((xx - 150))) && ($G.cursorx < ((xx + 150)))) && ($G.cursory > ((yy - 22)))) && ($G.cursory < ((yy + 30))));
}
if ($t((clickZone))) {
if ($t(((($G.gameendtimer == 0) && ($G.gamestarttimer == 0))))) {
if ($t((($G.pauseSounds[s0.pButt] == false)))) {
($G.pauseSounds ??= [])[s0.pButt] = true;
$F.s_play.call(s0,(203/*snd_blip*/),(1.3 - ((s0.pButt * 0.1))),(1.3 - ((s0.pButt * 0.1))));
}
}
if ($t(((($t(menupressed) && ($G.gameendtimer == 0)) && ($G.gamestarttimer == 0))))) {
if ($t((((s0.pButt < 4) && (s0.pButt != $G.fState))))) {
$F.s_play.call(s0,(195/*s_scroll_up*/),1,1);
$G.fState = $F.save_data_global.call(s0,"fState",s0.pButt);
$G.currentSaveFile = (("irule" + $f.string.call(s0,$G.fState)) + ".dat");
$G.currentRunFile = (("irule" + $f.string.call(s0,$G.fState)) + "Run.dat");
s0.hasgamestate = $F.game_state_exists.call(s0);
if ($t(($f.file_exists.call(s0,$G.currentRunFile)))) {
$F.json_open.call(s0,$G.currentRunFile);
$G.savedLevel = $F.json_read.call(s0,"level",0);
$G.savedLoop = $F.json_read.call(s0,"loop",1);
$F.json_close.call(s0);
}
} else { if ($t(((s0.pButt == 4)))) {
$F.print.call(s0,"Savefile changed",$G.fState);
$F.load_progress.call(s0,$G.fState,true);
s0.menu_mode = 0;
$F.s_play.call(s0,(196/*s_scroll_down*/),1,1);
} }
}
txtColor = 65535;
} else {
($G.pauseSounds ??= [])[s0.pButt] = false;
}
if ($t(((s0.pButt < 4)))) {
var icon = 0;
var prog = s0.calculatedProgress[s0.pButt];
if ($t(((prog <= 0)))) { icon = 0; } else { if ($t(((prog <= 25)))) { icon = 2; } else { if ($t(((prog <= 50)))) { icon = 4; } else { if ($t(((prog <= 75)))) { icon = 6; } else { if ($t(((prog < 100)))) { icon = 8; } else { icon = 10; } } } } }
var sc = 0.91;
if ($t((clickZone))) { sc = 1; }
$f.draw_sprite_ext.call(s0,(48/*ui_fileSelect*/),(((((s0.pButt != $G.fState)) * 2)) + ((clickZone * 1))),xx,yy,1,1,0,(16777215),0.9);
$f.draw_sprite_ext.call(s0,(49/*ui_fileSelectIcon*/),(icon + ((((s0.loadPicTimer < 1)) * 1))),(xx + 138),(yy - 2),sc,sc,0,(16777215),1);
if ($t(((s0.pButt != $G.fState)))) { $f.draw_sprite_ext.call(s0,(49/*ui_fileSelectIcon*/),(icon + ((((s0.loadPicTimer < 1)) * 1))),(xx + 138),(yy - 2),sc,sc,0,(0),0.5); }
}
$F.text.call(s0,xx,(((yy + (((((s0.pButt == 4) && $t(clickZone))) * 2)))) - ((((s0.pButt < 4)) * 10))),txt,txtColor,1);
if ($t(((s0.pButt < 4)))) { $F.text.call(s0,xx,(yy + 10),(($F.loc.call(s0,"statsUnlockedContent") + $f.string.call(s0,s0.calculatedProgress[s0.pButt])) + "%"),8421504,1); }
}
}
for (const s1 of $with(s0, ((59/*o_options*/)))) { $f.event_perform.call(s1,(8),(0)); }
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,(1 - ((s0.startTimer / 60))));
if ($t(((s0.discl <= 180)))) {
if ($t(($f.window_has_focus.call(s0)))) { s0.discl += 1; }
var a = 1;
if ($t(((s0.discl < 60)))) { a = (s0.discl / 60); }
if ($t(((s0.discl > 120)))) { a = (1 - ((((s0.discl - 120)) / 60))); }
$F.text.call(s0,($B.room_width / 2),($B.room_height / 2),"by Doctor Hummer",16777215,a);
if ($t(((s0.discl >= 180)))) {
s0.discl = 181;
s0.m_menu = $f.audio_play_sound.call(s0,(232/*mus_menu*/),1,1);
$f.audio_sound_gain.call(s0,s0.m_menu,(($G.volumeMusic * ((1 - (($G.gamestarttimer / 90))))) * ((s0.startMusic / 60))),0);
$f.audio_sound_pitch.call(s0,s0.m_menu,1.066);
}
} else { if ($t(((s0.discl < 240)))) {
var a = 0;
if ($t(((s0.startTimer < 20)))) { a = (1 - ((s0.startTimer / 20))); }
$F.text.call(s0,($B.room_width / 2),20,$F.loc.call(s0,"disclaimer1"),$f.make_colour_rgb.call(s0,216,47,47),a);
$F.text.call(s0,($B.room_width / 2),($B.room_height / 2),$F.loc.call(s0,"disclaimer2"),16777215,a);
$F.text.call(s0,($B.room_width / 2),($B.room_height - 20),$F.loc.call(s0,"disclaimer3"),65535,a);
if ($t((($t(((($t($f.keyboard_check_pressed.call(s0,(1))) || $t(menupressed)) || $t($f.mouse_check_button_pressed.call(s0,(2)))))) && (s0.discl < 240))))) {
$F.s_play.call(s0,(201/*s_switch*/),0.9,0.9);
$f.url_open.call(s0,"https://www.microsoft.com/en-us/download/confirmation.aspx?id=35");
s0.discl = $F.save_data_global.call(s0,"warning",240);
}
} }
}
if ($t((($G.gamestarttimer > 0)))) {
$F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,($G.gamestarttimer / 15));
$f.draw_sprite_ext.call(s0,(46/*ui_beforeGameStarts*/),s0.loadPic,($B.room_width / 2),($B.room_height / 2),$oi(14).loadPicScale,$oi(14).loadPicScale,0,(16777215),($G.gamestarttimer / 60));
}
}
});
$EV("o_overgame","Draw","64",function(){ const s0 = this;
{
var mx = $f.device_mouse_x_to_gui.call(s0,0);
var my = $f.device_mouse_y_to_gui.call(s0,0);
var _normal = false;
if ($t((((((!($t($f.instance_exists.call(s0,(15/*o_control*/))))) || $t($oi(15).paused)) || ($B.room == (0/*r_menu*/))) || $t((($t($f.instance_exists.call(s0,(104/*o_reward*/))) && $t($oi(104).draw_options)))))))) { _normal = true; }
if ($t((((!($t($G.is_mobile_val))) && $t(_normal))))) {
$f.draw_sprite_ext.call(s0,(313/*s_cursor_gameover*/),0,mx,my,2,2,0,(16777215),1);
return;
}
var cX = 0;
var cY = 0;
var cursorsprite = (-(1));
var cursorindex = (-(1));
var mtype = $G.mouse_type;
if ($t(((mtype == 0)))) {
cX = 12;
cY = 12;
} else { if ($t(((mtype == 1016)))) {
cX = 12;
cY = (-(12));
} }
if ($t((((mtype == 1) && $t($F.check_item.call(s0,0,0)))))) {
cursorsprite = (312/*s_cursor_redshovel*/);
cursorindex = 0;
} else { if ($t(((mtype <= (-(1)))))) {
cursorsprite = (202/*s_cursor_pills*/);
cursorindex = $F.pill_skin.call(s0,mtype);
} else { if ($t((((mtype >= 1000) && (mtype < 10000))))) {
if ($t((((mtype == 1016) && ($G.dropper != (-(1))))))) { $F.draw_babyPacked.call(s0,((mx + cX) + 25),(((my + cY)) - 25),$G.dropper,0,1,2); }
if ($t((((mtype == 1009) && ($G.babyPacked == (-(1))))))) {
cursorsprite = (12/*ui_card_alt*/);
cursorindex = 1;
} else { if ($t((((mtype == 1012) && $t($F.check_item.call(s0,0,(0))))))) {
cursorsprite = (12/*ui_card_alt*/);
cursorindex = 2;
} else {
cursorsprite = (7/*ui_item_active*/);
cursorindex = (mtype - 1000);
} }
} else {
cursorsprite = (201/*s_cursor*/);
cursorindex = mtype;
} } }
for (const s1 of $with(s0, ((15/*o_control*/)))) {
if ($t(((((!($t(s1.paused))) && (!($t(s1.gonnapause)))) && $t((((!($t($G.is_mobile_val))) || $t((($t($G.mouse_dragging) && (mtype != 0))))))))))) {
var xx = (mx + cX);
var yy = (my + cY);
if ($t(((mtype < 10000)))) {
var ang = (s1.press_angle + ((((($oi(16).draggedAway / 60)) * $oi(16).draggedAway) * 18)));
$f.draw_sprite_ext.call(s1,cursorsprite,cursorindex,xx,yy,2,2,ang,(16777215),1);
} else {
$F.draw_enemyCard.call(s1,mtype,xx,yy,(-(2)),2,s1.image_angle,s1.image_blend);
}
if ($t(((!($t($G.gameendtimer)))))) {
var timer = $G.restartTimer;
var t = (1 + ((timer / 2)));
xx = (mx + 48);
yy = (my + 48);
$f.draw_sprite_ext.call(s1,(317/*charger_spin*/),0,xx,yy,2,2,s1.image_angle,s1.image_blend,(timer / 80));
$f.draw_sprite_ext.call(s1,(317/*charger_spin*/),t,xx,yy,2,2,s1.image_angle,(65280),(timer / 80));
}
}
if ($t((($t($f.keyboard_check.call(s1,$f.ord.call(s1,"R"))) && (!($t($G.consoleActive))))))) {
if ($t((((!($t($G.gameendtimer))) && (!($t($G.justRestarted))))))) {
if ($t(((!($t($G.restartTimer)))))) { $F.s_play.call(s1,(34/*s_charger_precharge*/),(1 + $G.fastMode)); }
$G.restartTimer += ((1 + $G.fastMode));
if ($t((($G.restartTimer >= 80)))) {
$F.s_play.call(s1,(214/*s_gameend*/),1,1);
$G.gameendtimer = 1;
$G.superrestart = true;
$G.justRestarted = true;
}
}
} else {
if ($t(($G.restartTimer))) { $f.audio_stop_sound.call(s1,(34/*s_charger_precharge*/)); }
$G.restartTimer = 0;
$G.justRestarted = false;
}
}
;
}
});
$EV("o_overgame","KeyPress","70",function(){ const s0 = this;
{
if ($t(($G.consoleActive))) { return; }
if ($t(((!($t($G.is_mobile_val)))))) {
if ($t(($f.window_get_fullscreen.call(s0)))) {
$F.s_play.call(s0,(201/*s_switch*/),0.8,0.8);
$f.window_set_fullscreen.call(s0,false);
} else {
$F.s_play.call(s0,(201/*s_switch*/),1.1,1.1);
$f.window_set_fullscreen.call(s0,true);
}
$F.save_data_global.call(s0,"fullscreen",$f.window_get_fullscreen.call(s0));
}
}
});
$EV("o_overgame","Other","3",function(){ const s0 = this;
{
$f.directory_destroy.call(s0,"loctemp");
}
});
$EV("o_overgame","Other","4",function(){ const s0 = this;
{
$G.cam_x = 0;
$G.cam_y = 0;
}
});
$EV("o_overgame","Other","5",function(){ const s0 = this;
{
$F.json_close_all.call(s0);
}
});
$EV("o_overgame","Other","62",function(){ const s0 = this;
{
if ($t(((($f.ds_map_find_value.call(s0,$B.async_load,"id") == s0.updateChecker) && ($f.ds_map_find_value.call(s0,$B.async_load,"status") == 0))))) {
if ($t(((!($t($f.is_string.call(s0,$f.ds_map_find_value.call(s0,$B.async_load,"result")))))))) { return; }
var result = $f.json_decode.call(s0,$f.ds_map_find_value.call(s0,$B.async_load,"result"));
if ($t(((!($t($F.__is_undefined_override.call(s0,result))))))) {
var ver = $f.ds_map_find_value.call(s0,result,"latest");
if ($t(($F.__is_undefined_override.call(s0,ver)))) { return; }
var verbuild = $f.real.call(s0,$f.string_digits.call(s0,ver));
if ($t((((verbuild > 0) && (verbuild > $G.versionBuild))))) {
$f.instance_deactivate_all.call(s0,1);
s0.updateAvailable = 1;
if ($t((($B.os_type == (5))))) { s0.updateDownloadUrl = $f.ds_map_find_value.call(s0,result,"downloadLink"); }
$F.s_play.call(s0,(201/*s_switch*/),0.8,1.1);
}
s0.updateVersion = ver;
}
s0.updateChecker = (-(1));
}
}
});
$EV("o_overgame","Step","0",function(){ const s0 = this;
{
$f.window_set_cursor.call(s0,(-1));
if ($t(((s0.m_menu != (-(1)))))) {
$f.audio_sound_gain.call(s0,s0.m_menu,(($G.volumeMusic * ((1 - (($G.gamestarttimer / 30))))) * ((s0.startMusic / 60))),0);
$f.audio_sound_pitch.call(s0,s0.m_menu,1.066);
}
if ($t((($t(s0.updateAvailable) || $t(s0.locales_failed))))) { return; }
if ($t((($G.gameendtimer >= 1)))) {
$G.gameendtimer += 1;
if ($t((($t($G.superrestart) && $t(((($G.gameMode == 0) || ($G.gameMode == 1)))))))) { $F.json_delete.call(s0,$G.currentRunFile); }
}
if ($t(((($G.gameendtimer >= 40) || $t(((($G.gameendtimer > 0) && $t($G.fastMode)))))))) {
if ($t(($G.superrestart))) {
$f.audio_stop_all.call(s0);
$G.gameendtimer = 0;
$G.gamestarttimer = 0;
$G.restartTimer = 0;
$G.superrestart = false;
$f.room_restart.call(s0);
} else { if ($t((($B.room == (0/*r_menu*/))))) {
$f.game_end.call(s0);
} else {
$f.game_restart.call(s0);
} }
}
if ($t((($G.gamestarttimer >= 1)))) {
var n = ($t($G.fastMode) ? 4 : 1);
$G.gamestarttimer += n;
s0.loadPicScale += ((n * 0.001));
}
if ($t(((($G.gamestarttimer >= 240) || $t($G.quickreset))))) {
s0.m_menu = (-(1));
s0.hasgamestate = 0;
if ($t(((!($t($G.fastMode)))))) { $f.audio_stop_all.call(s0); }
$G.gameendtimer = 0;
$G.gamestarttimer = 0;
$G.restartTimer = 0;
$G.quickreset = 0;
$f.room_goto.call(s0,(1/*r_game*/));
}
if ($t(((s0.discl > 180)))) {
if ($t(((s0.startMusic < 60)))) { s0.startMusic += 1; }
}
if ($t(((s0.discl == 240)))) {
if ($t(((s0.startTimer < 60)))) { s0.startTimer += 1; } else { if ($t((($G.gamestarttimer < 0)))) { $G.gamestarttimer = 0; } }
}
if ($t(((s0.loadPicTimer < 2)))) { s0.loadPicTimer += 0.125; } else { s0.loadPicTimer = 0; }
if ($t(((s0.loadPicTimer < 1)))) { s0.loadPic = s0.loadPicOrig; } else { s0.loadPic = (s0.loadPicOrig + 1); }
($G.time++);
if ($t(($G.console))) {
if ($t(((!($t($f.instance_exists.call(s0,(1/*o_console*/)))))))) { $F.instance_create.call(s0,0,0,(1/*o_console*/)); }
} else { if ($t(($f.instance_exists.call(s0,(1/*o_console*/))))) {
$f.instance_destroy.call(s0,(1/*o_console*/));
} }
$f.camera_set_view_pos.call(s0,$B.view_camera,$G.cam_x,$G.cam_y);
}
});
$EV("o_overgame","Step","1",function(){ const s0 = this;
{
if ($t(((($B.os_type != (5)) && $t($f.window_has_focus.call(s0)))))) {
if ($t((((s0.old_width != $f.window_get_width.call(s0)) || (s0.old_height != $f.window_get_height.call(s0)))))) {
$F.scrWindowResize.call(s0);
s0.old_width = $f.window_get_width.call(s0);
s0.old_height = $f.window_get_height.call(s0);
}
}
if ($t(((!($t($G.gamepad)))))) {
$G.cursorx = $B.mouse_x;
$G.cursory = $B.mouse_y;
}
}
});
$EV("o_pickup","Create","0",function(){ const s0 = this;
{
s0.toBrazil = false;
s0.limit = (s0.y + 10);
s0.timer = 0;
s0.disappears = true;
s0.value = 50;
s0.pickup_type = 0;
s0.pill_type = 0;
s0.a = 1;
s0.am = 0;
s0.movex = 22;
s0.movey = 22;
s0.payout = false;
s0.fast_pickup = true;
s0.pickup_sound = (24/*s_pickup_heart*/);
}
});
$EV("o_pickup","Step","0",function(){ const s0 = this;
{
if ($t(((!($t(s0.toBrazil)))))) {
if ($t(((s0.y < s0.limit)))) {
if ($t(((s0.pickup_type == 1)))) { s0.gravity = $F.gn.call(s0,0.1); } else { s0.gravity = $F.gn.call(s0,0.033); }
if ($t(((s0.x > (($oi(15).levelBorder - 22)))))) { s0.x += ((((($oi(15).levelBorder - 22) - s0.x)) * $F.gn.call(s0,0.05))); }
} else {
s0.gravity = 0;
s0.speed = 0;
}
if ($t((s0.disappears))) {
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer > ((500 - $f.clamp.call(s0,((($G.hardmode * 200)) + (($F.check_curse.call(s0,0) * 320))),0,400))))))) {
if ($t((((s0.am == 0) && (s0.a > 0.25))))) { s0.a -= 0.05; } else { s0.am = 1; }
if ($t((((s0.am == 1) && (s0.a < 1))))) { s0.a += 0.05; } else { s0.am = 0; }
}
if ($t(((s0.timer > ((560 - $f.clamp.call(s0,((($G.hardmode * 200)) + (($F.check_curse.call(s0,0) * 320))),0,400))))))) {
s0.image_alpha -= 0.1;
s0.image_xscale -= 0.025;
s0.image_yscale -= 0.025;
if ($t(((s0.image_alpha <= 0)))) { $f.instance_destroy.call(s0); }
}
}
} else {
s0.a = 1;
$f.move_towards_point.call(s0,s0.movex,s0.movey,($f.distance_to_point.call(s0,s0.movex,s0.movey) / 8));
if ($t((($f.distance_to_point.call(s0,s0.movex,s0.movey) < 24)))) {
s0.image_alpha -= 0.1;
if ($t(((!($t(s0.payout)))))) {
if ($t(((s0.pickup_type == 0)))) {
$F.scr_add_hearts.call(s0,s0.value);
} else { if ($t(((s0.pickup_type == 1)))) {
$F.scr_add_money.call(s0,s0.value);
$oi(15).coinsevercollected = true;
} else { if ($t(((s0.pickup_type == 2)))) {
$F.update_pills.call(s0);
} else { if ($t(((s0.pickup_type == 3)))) {
$F.update_cards.call(s0);
} } } }
s0.payout = true;
}
}
if ($t(((s0.image_alpha <= 0)))) { $f.instance_destroy.call(s0); }
}
if ($t(((s0.pickup_type > 0)))) { s0.depth = (($B.room_height - s0.y) - 25); } else { s0.depth = (-(99999)); }
var mx = $G.cursorx;
var my = $G.cursory;
var hold = $f.mouse_check_button.call(s0,(1));
var pressed = $f.mouse_check_button_pressed.call(s0,(1));
if ($t(($G.is_mobile_val))) {
var touch = $F.get_nearest_touch.call(s0);
mx = (-(1000));
my = (-(1000));
if ($t(((touch != (-(1)))))) {
mx = $f.device_mouse_x.call(s0,touch);
my = $f.device_mouse_y.call(s0,touch);
hold = $f.device_mouse_check_button.call(s0,touch,(1));
}
}
if ($t((($t((($t((($t(s0.fast_pickup) && $t(hold)))) || $t((((!($t(s0.fast_pickup))) && $t(pressed))))))) && $t($f.position_meeting.call(s0,mx,my,s0)))))) {
if ($t(((s0.pickup_type < 2)))) {
if ($t(((!($t(s0.toBrazil)))))) {
if ($t(((s0.pickup_type == 1)))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/))))) {
s1.sprite_index = (194/*s_pickup_coin_effect*/);
s1.image_xscale = 1.2;
s1.image_yscale = 1.2;
}
}
$F.s_play.call(s0,s0.pickup_sound,0.8,1);
s0.toBrazil = true;
}
}
if ($t((((s0.pickup_type == 2) && ($G.mouse_type > (-(1))))))) {
if ($t(((!($t(s0.toBrazil)))))) {
if ($t((($f.ds_list_size.call(s0,$oi(15).mypills) >= $G.maxpills)))) {
var yy;
if ($t(((s0.y < (($B.room_height / 2)))))) { yy = 16; } else { yy = (-(8)); }
var xx;
if ($t(((s0.x < (($B.room_width / 2)))))) { xx = (-(1)); } else { xx = 1; }
for (const s1 of $with(s0, ($F.instance_create.call(s0,s0.x,(s0.y + yy),(79/*o_pickup_pill*/))))) {
s1.limit = ((s0.y + 8) + yy);
s1.direction = (90 + (($f.random.call(s1,10) * xx)));
s1.speed = 0.66;
s1.pill_type = $f.ds_list_find_value.call(s1,$oi(15).mypills,0);
s1.image_index = $F.pill_skin.call(s1,$f.ds_list_find_value.call(s1,$oi(15).mypills,0));
}
$f.ds_list_delete.call(s0,$oi(15).mypills,0);
$F.s_play.call(s0,(197/*s_scroll_fail*/),0.8,1);
} else {
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
}
s0.movex = $oi(15).nextpillx;
$f.ds_list_add.call(s0,$oi(15).mypills,s0.pill_type);
s0.toBrazil = true;
}
}
if ($t((((s0.pickup_type == 3) && ($G.mouse_type == 0))))) {
if ($t(((!($t(s0.toBrazil)))))) {
if ($t(((((s0.c_type == 3) || (s0.c_type == 5)) || (s0.c_type == 33))))) { s0.c_type = 2; }
if ($t((($f.ds_list_size.call(s0,$oi(15).mybabies) >= $G.maxbabies)))) {
if ($t(((s0.shaked < 20)))) {
s0.shaked = 60;
$F.s_play.call(s0,(197/*s_scroll_fail*/),0.8,1);
}
} else {
$F.s_play.call(s0,(176/*s_pickup_pill*/),0.8,1);
$f.ds_list_add.call(s0,$oi(15).mybabies,s0.c_type);
s0.toBrazil = true;
}
}
}
}
}
});
$EV("o_pickup_card","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_card","Create_0");
s0.image_speed = 0;
s0.c_type = 3;
s0.timer = (-(300));
s0.movex = $oi(15).nextcardx;
s0.movey = $oi(15).nextcardy;
if ($t((($G.noMoreFuckingMeatOnBossLevels < 3)))) { ($G.noMoreFuckingMeatOnBossLevels++); } else { $G.noMoreFuckingMeatOnBossLevels = 0; }
s0.pickup_type = 3;
s0.fast_pickup = false;
s0.spin = 0;
s0.shaked = 0;
}
});
$EV("o_pickup_card","Draw","0",function(){ const s0 = this;
{
s0.dist = (((s0.limit - s0.y)) / 300);
var headshake = 0;
var xx = ((s0.x + 22) + headshake);
var yy = s0.y;
if ($t(((s0.shaked > 0)))) {
if ($t(((((s0.shaked % 4)) == 0)))) { headshake = (s0.shaked * 0.025); } else { headshake = (s0.shaked * (-(0.025))); }
}
if ($t(((!($t(s0.toBrazil)))))) { $f.draw_sprite_ext.call(s0,(62/*shadow*/),0,xx,(s0.limit + ((((s0.bbox_bottom - s0.bbox_top)) / 2))),((((1 - s0.dist)) * s0.image_xscale) * 0.75),((((1 - s0.dist)) * s0.image_yscale) * 0.75),0,s0.image_blend,((((0.33 - ((0.33 * s0.dist)))) * s0.image_alpha) * s0.image_xscale)); }
s0.spin += 0.33;
var xs = (s0.image_xscale * 0.66);
var ys = (s0.image_yscale * 0.66);
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,xx,(yy + 22),xs,ys,s0.spin,s0.image_blend,((s0.a * 0.55) * s0.image_alpha));
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,xx,(yy + 22),xs,ys,(-(s0.spin)),s0.image_blend,((s0.a * 0.275) * s0.image_alpha));
$f.draw_sprite_ext.call(s0,(2/*ui_card_back*/),0,(xx - 22),yy,1,1,s0.image_angle,s0.image_blend,(s0.a * s0.image_alpha));
$f.draw_sprite_ext.call(s0,(2/*ui_card_back*/),2,(xx - 22),yy,1,1,s0.image_angle,s0.image_blend,((s0.a * s0.image_alpha) * ((s0.shaked / 60))));
$f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(s0.c_type - 1),(xx - 22),yy,1,1,s0.image_angle,s0.image_blend,(s0.a * s0.image_alpha));
}
});
$EV("o_pickup_card","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_card","Step_0");
if ($t((($G.mouse_type == 0)))) { s0.fast_pickup = true; } else { s0.fast_pickup = false; }
var tooMuch = 0;
for (s0.jj = 0; (s0.jj < $f.ds_list_size.call(s0,$oi(15).mybabies)); s0.jj += 1) {
if ($t((($t($F.isDefensiveBaby.call(s0,$f.ds_list_find_value.call(s0,$oi(15).mybabies,s0.jj))) || $t($F.isInstantBaby.call(s0,$f.ds_list_find_value.call(s0,$oi(15).mybabies,s0.jj))))))) { (tooMuch++); }
}
if ($t((($t(((((((((s0.c_type == 5) || (s0.c_type == 12)) || (s0.c_type == 24)) || (s0.c_type == 999)) || $t($F.isProductiveBaby.call(s0,s0.c_type))) || $t((($t(((($G.noMoreFuckingMeatOnBossLevels > 0) || (tooMuch >= 2)))) && $t((($t($F.isDefensiveBaby.call(s0,s0.c_type)) || $t($F.isInstantBaby.call(s0,s0.c_type))))))))) || $t((((s0.c_type == 10) && ($f.instance_number.call(s0,(32/*o_baby_HallowedGround*/)) >= 2))))))) && (s0.y < (-(22))))))) {
if ($t((($f.instance_number.call(s0,(24/*o_baby_BBobby*/)) < 4)))) { s0.c_type = 2; } else { s0.c_type = $f.ds_list_find_value.call(s0,$oi(15).availablebabies,$f.irandom.call(s0,($f.ds_list_size.call(s0,$oi(15).availablebabies) - 1))); }
}
if ($t(((s0.shaked > 0)))) { s0.shaked = $f.lerp.call(s0,s0.shaked,0,$F.gn.call(s0,0.33)); }
}
});
$EV("o_pickup_heart","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_heart","Create_0");
s0.image_speed = 0.25;
s0.spin = 0;
}
});
$EV("o_pickup_heart","Draw","0",function(){ const s0 = this;
{
s0.dist = (((s0.limit - s0.y)) / 300);
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.limit,(((1 - s0.dist)) * s0.image_xscale),(((1 - s0.dist)) * s0.image_yscale),0,s0.image_blend,((((0.33 - ((0.33 * s0.dist)))) * s0.image_alpha) * s0.image_xscale));
s0.spin += 0.33;
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,s0.x,(s0.y - 8),(s0.image_xscale * 0.5),(s0.image_yscale * 0.5),s0.spin,s0.image_blend,((s0.a * 0.4) * s0.image_alpha));
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,s0.x,(s0.y - 8),(s0.image_xscale * 0.5),(s0.image_yscale * 0.5),(-(s0.spin)),s0.image_blend,((s0.a * 0.2) * s0.image_alpha));
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,(s0.a * s0.image_alpha));
}
});
$EV("o_pickup_heart","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_heart","Step_0");
s0.image_speed = $F.gn.call(s0,0.25);
}
});
$EV("o_pickup_item","Create","0",function(){ const s0 = this;
{
s0.tier = 0;
s0.item = 0;
s0.price = 0;
s0.setup = true;
s0.hover = false;
s0.cursed = false;
s0.shake = 0;
s0.image_speed = 0;
s0.soldout = false;
s0.fixed_price = true;
}
});
$EV("o_pickup_item","Draw","0",function(){ const s0 = this;
{
s0.image_index = s0.item;
if ($t(((s0.tier == (-(1)))))) { s0.sprite_index = (8/*ui_item_charger_token*/); } else { if ($t(((s0.tier == 0)))) { s0.sprite_index = (5/*ui_item_tier1*/); } else { if ($t(((s0.tier == 1)))) { s0.sprite_index = (6/*ui_item_tier2*/); } } }
var c = 12632256;
if ($t((($t(s0.hover) && (!($t(s0.soldout))))))) { c = 16777215; }
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,1,1,0,c,s0.image_alpha);
if ($t((s0.soldout))) {
$f.draw_sprite_ext.call(s0,(10/*ui_item_soldout*/),0,s0.x,s0.y,1,1,0,(16777215),s0.image_alpha);
if ($t((s0.cursed))) {
$F.d3d_set_fog.call(s0,true,13589899,0,0);
$f.draw_sprite_ext.call(s0,(10/*ui_item_soldout*/),0,s0.x,s0.y,1,1,0,s0.image_blend,(s0.image_alpha * 0.33));
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
}
} else { if ($t((((s0.price > 0) || $t((($t(s0.cursed) && $t((($t($f.instance_exists.call(s0,(104/*o_reward*/))) && $t($oi(104).toShop))))))))))) {
$f.draw_sprite_ext.call(s0,(14/*ui_heart*/),1,(s0.x + 10),(s0.y + 64),1,1,0,s0.image_blend,s0.image_alpha);
var col = 16777215;
if ($t((s0.cursed))) { col = 13589899; }
if ($t((($G.money < s0.price)))) { col = 8421504; }
$F.text.call(s0,(s0.x + 28),(s0.y + 63),$f.string.call(s0,s0.price),col,s0.image_alpha);
} }
}
});
$EV("o_pickup_item","Step","0",function(){ const s0 = this;
{
if ($t(((!($t(s0.fixed_price)))))) {
s0.price = $F.item_tier_price.call(s0,s0.tier);
if ($t((s0.cursed))) { s0.price = ($t(((s0.price == 99))) ? 33 : 0); }
if ($t(($F.check_item.call(s0,true,(1))))) { s0.price = $f.round.call(s0,(s0.price * 0.33)); }
}
if ($t((($t($f.instance_exists.call(s0,(104/*o_reward*/))) && $t($oi(104).choosencards))))) { return; }
if ($t(($f.point_in_circle.call(s0,$G.cursorx,$G.cursory,(s0.x + 22),(s0.y + 22),25)))) {
if ($t(((!($t(s0.hover)))))) { s0.hover = true; }
} else { if ($t((s0.hover))) {
s0.hover = false;
} }
if ($t(((($t(s0.hover) && (!($t(s0.soldout)))) && $t($F.mouse_ui_clicked.call(s0)))))) {
if ($t((($G.money >= s0.price)))) {
if ($t((((s0.price > 0) || $t((($t($f.instance_exists.call(s0,(104/*o_reward*/))) && $t($oi(104).toShop)))))))) {
$G.money -= s0.price;
$F.s_play.call(s0,(210/*s_kaching*/));
}
if ($t((s0.cursed))) {
$F.s_play.call(s0,(2/*s_cursed*/),0.85,0.9);
$F.s_play.call(s0,(238/*s_cursed2*/),1,1.05);
for (const s1 of $with(s0, ((104/*o_reward*/)))) {
s1.D6RolledShake = 60;
s1.drawCursed = 60;
}
var curse = $F.curse_decide.call(s0);
if ($t(((curse != undefined)))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,(((s0.bbox_left + s0.bbox_right)) / 2),(((s0.bbox_top + s0.bbox_bottom)) / 2),(10/*o_curse_popup*/))))) { s1.type = curse; }
$F.curse_add.call(s0,curse,true);
}
}
$F.inventory_item_add.call(s0,s0.tier,s0.item);
if ($t(((s0.tier != (-(1)))))) { $G.noItems = false; }
if ($t(((s0.price <= 0)))) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,(s0.x + 22),(s0.y + 20),(105/*explosion*/))))) {
s1.sprite_index = (184/*poof_baby*/);
s1.depth = (s0.depth - 1);
}
$F.s_play.call(s0,(188/*s_baby_fail*/),1.2,1.3);
$f.instance_destroy.call(s0);
} else {
s0.soldout = true;
}
} else {
$F.s_play.call(s0,(197/*s_scroll_fail*/),0.85,0.95);
s0.shake = 4;
}
}
;
}
});
$EV("o_pickup_penny","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_penny","Create_0");
s0.image_speed = 0.25;
s0.pickup_type = 1;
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
s0.movex = cX;
s0.movey = cY;
s0.value = 1;
s0.pickup_sound = (25/*s_pickup_penny*/);
}
});
$EV("o_pickup_penny","Draw","0",function(){ const s0 = this;
{
s0.dist = (((s0.limit - s0.y)) / 300);
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,(s0.x - 0.5),(s0.limit + 2),((((1 - s0.dist)) * s0.image_xscale) * 0.75),(((1 - s0.dist)) * s0.image_yscale),0,s0.image_blend,((((0.33 - ((0.33 * s0.dist)))) * s0.image_alpha) * s0.image_xscale));
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,(s0.a * s0.image_alpha));
}
});
$EV("o_pickup_penny","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_penny","Step_0");
s0.image_speed = $F.gn.call(s0,0.25);
}
});
$EV("o_pickup_pill","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_pickup_pill","Create_0");
s0.image_speed = 0;
s0.pill_type = ((-($f.irandom.call(s0,($G.ingamePills - 1)))) - 1);
s0.image_index = $F.pill_skin.call(s0,s0.pill_type);
s0.timer = (-(300));
s0.movex = $oi(15).nextpillx;
s0.movey = $oi(15).nextpilly;
s0.pickup_type = 2;
s0.fast_pickup = false;
s0.spin = 0;
s0.appear = 0;
}
});
$EV("o_pickup_pill","Draw","0",function(){ const s0 = this;
{
s0.dist = (((s0.limit - s0.y)) / 300);
if ($t(((!($t(s0.toBrazil)))))) { $f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.limit,((((1 - s0.dist)) * s0.image_xscale) * 0.75),((((1 - s0.dist)) * s0.image_yscale) * 0.75),0,s0.image_blend,((((0.33 - ((0.33 * s0.dist)))) * s0.image_alpha) * s0.image_xscale)); }
s0.spin += 0.33;
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,s0.x,(s0.y - 8),(s0.image_xscale * 0.4),(s0.image_yscale * 0.4),s0.spin,s0.image_blend,((s0.a * 0.55) * s0.image_alpha));
$f.draw_sprite_ext.call(s0,(320/*s_trophy*/),1,s0.x,(s0.y - 8),(s0.image_xscale * 0.4),(s0.image_yscale * 0.4),(-(s0.spin)),s0.image_blend,((s0.a * 0.275) * s0.image_alpha));
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,(s0.a * s0.image_alpha));
}
});
$EV("o_pickup_pill","Step","0",function(){ const s0 = this;
{
s0.movex = $oi(15).nextpillx;
s0.movey = $oi(15).nextpilly;
$inh(s0,"o_pickup_pill","Step_0");
if ($t((($f.ds_list_size.call(s0,$oi(15).mypills) < $G.maxpills)))) { s0.fast_pickup = true; } else { s0.fast_pickup = false; }
if ($t((($t($F.check_item.call(s0,1,3)) && $t((((s0.pill_type == (-(2))) || (s0.pill_type == (-(5)))))))))) {
s0.pill_type = ((-($f.irandom.call(s0,($G.ingamePills - 1)))) - 1);
s0.image_index = $F.pill_skin.call(s0,s0.pill_type);
}
s0.appear = $f.lerp.call(s0,s0.appear,s0.image_alpha,$F.gn.call(s0,0.2));
}
});
$EV("o_plum","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_plum","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.stomptimer = 0;
s0.maxhp = 120;
s0.hp = 120;
s0.hpbaroffset = 50;
s0.speedmod = 0.225;
s0.scale = 1.15;
s0.shadowscale = 1.15;
s0.greed = 3;
s0.flying = true;
s0.canBeChampion = false;
s0.drawLayer = (253/*o_plum_layer*/);
s0.explodedsprite = (254/*o_plum_exploded*/);
s0.comingthroughlastframe = 3.5;
s0.approaching = false;
s0.delay = 0;
s0.soundup = 0;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_plum","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_plum","Step_0");
$F.check_pushed.call(s0,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t((((s0.image_index >= 3.5) && (s0.image_index < 6))))) { s0.image_index = 0; }
s0.speedmod += ((((0.225 - s0.speedmod)) * $F.gn.call(s0,0.0033)));
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod * 1.5),false))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,0.225,false);
if ($t(((((s0.x > (($B.room_width - 90))) && (s0.charmed == (-(1)))) && $t(s0.approaching))))) { s0.x += ((((($B.room_width - 90) - s0.x)) * $F.gn.call(s0,0.05))); }
s0.fliesabovebabies = false;
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
s0.speedmod = $F.gn.call(s0,0.225);
if ($t(((s0.image_index >= 11.5)))) { s0.image_index = 8; }
if ($t((($t((((s0.image_index >= 4) && (s0.image_index <= 7)))) || (s0.image_index >= 13))))) { s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod * 0.5),false))) * (-(s0.charmed))); } else { s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod * 1.5),false))) * (-(s0.charmed))); }
if ($t(((s0.image_index < 8)))) { s0.image_speed = $F.sped.call(s0,s0.speedmod,false); } else { s0.image_speed = $F.sped.call(s0,(s0.speedmod * 1.5),false); }
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((25 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((10 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) {
s0.target = (-(4));
s0.speedmod = 0;
}
s0.fliesabovebabies = true;
}
if ($t(((((s0.image_index > 6) && (s0.image_index < 8)) && (s0.soundup == 0))))) {
s0.soundup = 1;
$F.s_play.call(s0,(117/*s_plum_up*/),0.77,1);
}
if ($t((((s0.image_index > 12) && (s0.soundup == 1))))) {
s0.soundup = 0;
$F.s_play.call(s0,(118/*s_plum_down*/),0.77,1);
}
}
if ($t((s0.comingthrough))) { s0.speedmod = 0.225; }
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((25 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((10 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_poop","Alarm","0",function(){ const s0 = this;
{
if ($t((((($f.irandom.call(s0,(49 - $G.level)) == 1) && ($G.bossLevel == "")) && (!($t($G.noSpecialPoop))))))) {
s0.sprite_index = (304/*s_poop_blizzard*/);
s0.maxhp *= 4;
s0.hp *= 4;
}
if ($t((((((($f.irandom.call(s0,(49 - $G.level)) == 1) && ($G.bossLevel == "")) && (!($t($G.noSpecialPoop)))) && (!($t($G.noCoins)))) && (s0.sprite_index != (304/*s_poop_blizzard*/)))))) {
s0.sprite_index = (303/*s_poop_golden*/);
s0.maxhp *= 5;
s0.hp *= 5;
}
}
});
$EV("o_poop","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_poop","Create_0");
s0.maxhp = 100;
s0.hp = 100;
if ($t(($G.hardmode))) {
s0.maxhp = 200;
s0.hp = 200;
}
s0.image_speed = 0;
s0.image_xscale = $f.choose.call(s0,(-(1)),1);
(s0.alarm ??= [])[0] = 1;
if ($t(((!($t($oi(14).unlockedbaby[39])))))) {
for (const s1 of $with(s0, ((68/*o_poop*/)))) {
var xx = s1.actualX;
var yy = s1.actualY;
if ($t((((((((($t($f.place_meeting.call(s1,(xx + 45),yy,(68/*o_poop*/))) && $t($f.place_meeting.call(s1,(xx + 90),yy,(68/*o_poop*/)))) && $t($f.place_meeting.call(s1,xx,(yy + 45),(68/*o_poop*/)))) && $t($f.place_meeting.call(s1,xx,(yy + 90),(68/*o_poop*/)))) && $t($f.place_meeting.call(s1,(xx + 45),(yy + 90),(68/*o_poop*/)))) && $t($f.place_meeting.call(s1,(xx + 90),(yy + 90),(68/*o_poop*/)))) && $t($f.place_meeting.call(s1,xx,(yy + 135),(68/*o_poop*/)))) && $t($f.place_meeting.call(s1,xx,(yy + 180),(68/*o_poop*/))))))) {
$F.s_play.call(s1,(14/*s_baby_smart*/),1,1);
$F.checkAchievement.call(s1,39,true,false);
for (const s2 of $with(s1, ((68/*o_poop*/)))) {
if ($t(((($t(((((s2.actualX == s1.actualX) && (s2.actualY >= s1.actualY)) && (s2.actualY <= ((s1.actualY + 180)))))) || $t(((((s2.actualY == s1.actualY) && (s2.actualX >= s1.actualX)) && (s2.actualX <= ((s1.actualX + 90))))))) || $t(((((s2.actualY == ((s1.actualY + 90))) && (s2.actualX >= s1.actualX)) && (s2.actualX <= ((s1.actualX + 90)))))))))) {
s2.superPoopyImpRitual = true;
s2.hp = 0;
}
}
}
}
}
}
});
$EV("o_poop","Mouse","54",function(){ const s0 = this;
{
return;
}
});
$EV("o_poop","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_poop","Step_0");
if ($t(((((s0.hp / s0.maxhp)) > 0.75)))) { s0.image_index = 0; } else { if ($t(((((s0.hp / s0.maxhp)) > 0.5)))) { s0.image_index = 1; } else { if ($t(((((s0.hp / s0.maxhp)) > 0.25)))) { s0.image_index = 2; } else { if ($t(((((s0.hp / s0.maxhp)) > 0)))) { s0.image_index = 3; } else { s0.image_index = 4; } } } }
if ($t(((($oi(15).totalwaves == $G.maxwaves) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 0))))) { $F.hit_tile.call(s0,2000,(-(1))); }
}
});
$EV("o_projectile","Create","0",function(){ const s0 = this;
{
s0.creator = (-(4));
}
});
$EV("o_ragdoll","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_ragdoll","Create_0");
s0.attacking = false;
s0.timer = 0;
s0.state = 0;
s0.attack = 0;
s0.whooshTimer = 0;
s0.xx = 518;
s0.yy = ((($B.room_height / 2)) + 40);
s0.image_index = 0;
s0.target = (-(4));
s0.maxhp = 1250;
s0.hp = 1250;
s0.hpbaroffset = 50;
s0.boss = true;
s0.scale = 1;
s0.draw_shadow = false;
s0.greed = 0;
s0.flying = true;
s0.drawLayer = (290/*ragdoll_layer*/);
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_ragdoll","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_ragdoll","Draw_0");
if ($t((($t((((s0.state == 4) || (s0.state == 5)))) && (s0.attack == 0))))) {
var inter = (((120 - s0.timer)) / 120);
var inter2 = (s0.timer / 120);
$f.draw_sprite_ext.call(s0,(299/*death_skull_pulse*/),0,(s0.x - ((56 * s0.image_xscale))),(s0.y - 17),inter,inter,s0.timer,$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 60));
$f.draw_sprite_ext.call(s0,(298/*death_skull_ray*/),1,(s0.x - ((52 * s0.image_xscale))),(s0.y - 15),(inter2 * 1.5),(inter2 * 1.5),0,$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 60));
$f.draw_sprite_ext.call(s0,(298/*death_skull_ray*/),1,(s0.x - ((58 * s0.image_xscale))),(s0.y - 18),(inter2 * 1.5),(inter2 * 1.5),0,$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 60));
$f.draw_sprite_ext.call(s0,(298/*death_skull_ray*/),0,(s0.x - ((52 * s0.image_xscale))),(s0.y - 15),inter2,(1 + inter),(120 - s0.timer),$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 60));
$f.draw_sprite_ext.call(s0,(298/*death_skull_ray*/),0,(s0.x - ((58 * s0.image_xscale))),(s0.y - 18),inter2,(1 + inter),((-(120)) + s0.timer),$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 60));
$f.draw_sprite_ext.call(s0,(298/*death_skull_ray*/),0,(s0.x - ((52 * s0.image_xscale))),(s0.y - 15),inter2,(1 + inter),(240 - ((s0.timer * 2))),$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 120));
$f.draw_sprite_ext.call(s0,(298/*death_skull_ray*/),0,(s0.x - ((58 * s0.image_xscale))),(s0.y - 18),inter2,(1 + inter),((-(240)) + ((s0.timer * 2))),$f.make_colour_rgb.call(s0,211,82,207),(s0.timer / 120));
}
}
});
$EV("o_ragdoll","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_ragdoll","Step_0");
$F.check_pushed.call(s0,false);
var roomwidth = 640;
if ($t(((s0.state == (-(1)))))) {
s0.x += ((((((((roomwidth - 122)) + ((s0.attack * 0.25)))) - s0.x)) * 0.02));
s0.y += (((((((($B.room_height / 2)) + 40)) - s0.y)) * 0.01));
s0.image_speed = $F.sped.call(s0,0.2,true);
if ($t((((s0.image_index < 30) || (s0.image_index >= 33.5))))) { s0.image_index = 30; }
(s0.timer++);
if ($t(((s0.timer == 1)))) { $F.s_play.call(s0,(129/*s_mulligan1*/),0.75,0.75); }
if ($t(((s0.timer > 60)))) { s0.attack += ((s0.timer - 60)); }
if ($t(((((s0.timer % 9)) == 0)))) {
var ii = (s0.x + (($f.choose.call(s0,(-(1)),1) * $f.random_range.call(s0,22,44))));
var jj = (s0.y - $f.random.call(s0,80));
s0.a = $F.instance_create.call(s0,ii,jj,(105/*explosion*/));
s0.a.sprite_index = (200/*s_explosion_epic*/);
if ($t((((s0.timer > 28) && ($G.challengeType == 0))))) {
s0.coin = $F.drop_coin.call(s0,false);
s0.coin.toBrazil = true;
s0.coin.x = ii;
s0.coin.y = jj;
if ($t(((s0.timer > 100)))) {
s0.coin.value = 5;
s0.coin.sprite_index = (58/*pickup_nickel*/);
s0.coin.pickup_sound = (26/*s_pickup_nickel*/);
}
}
var sc = $f.random_range.call(s0,0.33,1);
s0.a.image_xscale = sc;
s0.a.image_yscale = sc;
s0.a.setdepth = (-(10000));
s0.a.image_speed = 0.66;
$F.s_play.call(s0,(160/*s_boss_explosion*/),0.9,1.25);
}
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((!($t(s1.boss)))))) { s1.hp = 0; }
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) { s1.hp = 0; }
for (const s1 of $with(s0, ((80/*o_pickup_card*/)))) { $f.instance_destroy.call(s1); }
if ($t(((s0.timer > 150)))) {
$oi(15).totalwaves = $G.maxwaves;
$f.instance_destroy.call(s0);
}
}
if ($t(((s0.state == 0)))) {
if ($t((((s0.timer > 80) && (s0.whooshTimer == 0))))) {
$F.s_play.call(s0,(157/*s_ragdoll_whoosh*/),0.8,1);
s0.whooshTimer = 1;
}
if ($t((((s0.timer > 80) && (s0.timer < 190))))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.033)));
if ($t(((s0.image_index >= 3.5)))) { s0.image_index = 0; }
} else { if ($t(((s0.timer >= 190)))) {
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t((((s0.image_index >= 5) && (s0.attack == 0))))) {
$F.s_play.call(s0,(153/*s_ragdoll_laugh*/),0.8,1);
s0.attack = 1;
}
if ($t(((s0.image_index >= 9.5)))) { s0.image_index = 6; }
if ($t(((s0.timer > 240)))) { s0.x += ((((s0.timer - 240)) * $F.gn.call(s0,0.2))); }
} }
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.033)));
s0.yy = $f.clamp.call(s0,($B.room_height - $G.cursory),125,($B.room_height - 125));
s0.timer += $F.gn.call(s0,1);
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t(((s0.timer > 320)))) {
s0.xx = (((roomwidth - 122)) + $f.choose.call(s0,(-(20)),0,30));
s0.yy = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(105)),(-(70)),(-(35)),0,40));
s0.state = 1;
s0.timer = 0;
s0.attack = 0;
s0.whooshTimer = 0;
}
}
if ($t((((s0.state == 1) || (s0.state == 6))))) {
if ($t((((s0.x > ((roomwidth + 100))) && (s0.whooshTimer == 0))))) {
$F.s_play.call(s0,(157/*s_ragdoll_whoosh*/),0.8,1);
s0.whooshTimer = $f.choose.call(s0,1,2,3);
}
if ($t(((s0.timer < 160)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.033)));
if ($t(((s0.state == 1)))) {
if ($t((((s0.image_index < 10) || (s0.image_index >= 13.5))))) { s0.image_index = 10; }
} else { if ($t((((s0.image_index < 34) || (s0.image_index >= 37.5))))) {
s0.image_index = 34;
} }
} else {
if ($t(((s0.state == 1)))) {
if ($t(((s0.image_index < 14)))) { s0.image_index = 14; }
if ($t(((s0.image_index >= 19.5)))) { s0.image_index = 16; }
} else {
if ($t((((s0.image_index < 38) && (!($t(s0.attack))))))) { s0.image_index = 38; }
if ($t((((s0.image_index >= 38.5) && $t(s0.attack))))) { s0.image_index = 15; } else { if ($t((((s0.image_index >= 19.5) && $t(s0.attack))))) { s0.image_index = 16; } }
}
if ($t((($t((($t((((s0.image_index >= 15) && (s0.state == 1)))) || $t((((s0.image_index >= 38.5) && (s0.state == 6))))))) && (s0.attack == 0))))) {
if ($t(((($F.ragdoll_check.call(s0,(23/*o_baby*/)) > 0) || ($F.ragdoll_check.call(s0,(17/*o_spot*/)) > 0))))) {
s0.arc = $F.shoot_arc.call(s0,s0.x,s0.y,s0.x,30,338,($B.room_height - 30),(23/*o_baby*/),$f.choose.call(s0,0,0,1),true,true,999);
if ($t(((s0.state == 1)))) { s0.arc.sprite_index = (155/*s_sorbet_projectile*/); } else { s0.arc.sprite_index = (156/*s_safe_projectile*/); }
}
$F.s_play.call(s0,$f.choose.call(s0,(154/*s_ragdoll_throw1*/),(155/*s_ragdoll_throw2*/)),1,1.1);
s0.attack = 1;
s0.pushed = 0.66;
}
if ($t(((s0.timer > 200)))) { s0.x += ((((s0.timer - 200)) * $F.gn.call(s0,0.2))); }
}
s0.y += ((((((s0.yy + ((((s0.whooshTimer - 2)) * 70)))) - s0.y)) * $F.gn.call(s0,0.0066)));
s0.yy = $f.clamp.call(s0,($B.room_height - $G.cursory),50,($B.room_height - 50));
s0.timer += $F.gn.call(s0,1);
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t(((s0.timer > 320)))) {
s0.xx = (((roomwidth - 125)) + $f.choose.call(s0,(-(20)),0,30));
s0.yy = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(105)),(-(70)),(-(35)),0,40));
if ($t(((($F.charmed_enemies.call(s0,(-(1)),0) <= 4) && ($f.random.call(s0,10) < 5))))) {
s0.state = $f.choose.call(s0,2,3);
} else { if ($t(((($f.instance_number.call(s0,(23/*o_baby*/)) >= 6) && ($f.random.call(s0,10) < 3))))) {
s0.state = $f.choose.call(s0,4,5);
} else {
s0.state = 1;
if ($t((($f.random.call(s0,9) < 2)))) { s0.state = 6; }
} }
s0.timer = $f.random_range.call(s0,(-(90)),0);
s0.attack = 0;
s0.whooshTimer = 0;
}
}
if ($t((((s0.state == 2) || (s0.state == 3))))) {
if ($t(((s0.timer < 0)))) { s0.timer = 0; }
if ($t((((s0.x > ((roomwidth + 100))) && (s0.whooshTimer == 0))))) {
$F.s_play.call(s0,(157/*s_ragdoll_whoosh*/),0.8,1);
s0.whooshTimer = 1;
}
if ($t(((s0.timer < 180)))) {
s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.033)));
if ($t(((s0.image_index < 20)))) { s0.image_index = 20; }
if ($t(((s0.image_index >= 23.5)))) { s0.image_index = 20; }
} else {
if ($t(((s0.image_index < 24)))) { s0.image_index = 24; }
if ($t((((s0.image_index >= 25) && (s0.attack == 0))))) {
var yRaw = $f.floor.call(s0,(((s0.y + $f.choose.call(s0,(-(45)),0,45))) / 45));
if ($t(((s0.hp > ((s0.maxhp * 0.66)))))) {
s0.a = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 0;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl.damage = 40;
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 90;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl.damage = 40;
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 180;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl.damage = 40;
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 270;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl.damage = 40;
} else { if ($t(((s0.hp > ((s0.maxhp * 0.33)))))) {
s0.a = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(85/*o_plum*/));
s0.fl.approaching = true;
s0.fl.maxhp = 120;
s0.fl.hp = 120;
if ($t((($f.random.call(s0,10) < 5)))) {
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 90;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl.damage = 40;
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((yRaw * 45)) + 40),(83/*o_fly*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = 270;
s0.fl.cantBeDouble = true;
s0.fl.sprite_index = (213/*o_fly_idle*/);
s0.fl.charmed = s0.charmed;
s0.fl.ifoundspeed = s0.ifoundspeed;
s0.fl.damage = 40;
}
} else { if ($t((($f.random.call(s0,10) < 4)))) {
s0.a = $F.instance_create.call(s0,(s0.x - 45),((($B.room_height - 90)) + 40),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.a = $F.instance_create.call(s0,(s0.x - 45),85,(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.fl = $F.instance_create.call(s0,(s0.x - 45),((($B.room_height - 90)) + 40),(85/*o_plum*/));
s0.fl.approaching = true;
s0.fl.maxhp = 120;
s0.fl.hp = 120;
s0.fl = $F.instance_create.call(s0,(s0.x - 45),85,(85/*o_plum*/));
s0.fl.approaching = true;
s0.fl.maxhp = 100;
s0.fl.hp = 100;
} else {
s0.a = $F.instance_create.call(s0,(s0.x - 45),(((((yRaw * 45)) + 40)) - 45),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.a = $F.instance_create.call(s0,(s0.x - 45),((((yRaw * 45)) + 40) + 45),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
s0.fl = $F.instance_create.call(s0,(s0.x - 45),(((((yRaw * 45)) + 40)) - 45),(85/*o_plum*/));
s0.fl.approaching = true;
s0.fl.maxhp = 100;
s0.fl.hp = 100;
s0.fl = $F.instance_create.call(s0,(s0.x - 45),((((yRaw * 45)) + 40) + 45),(85/*o_plum*/));
s0.fl.approaching = true;
s0.fl.maxhp = 100;
s0.fl.hp = 100;
} } }
$G.shake = 6;
$F.s_play.call(s0,(156/*s_ragdoll_summon*/),0.9,1.1);
$F.s_play.call(s0,(145/*s_summon*/),0.9,1.1);
s0.pushed = 1.25;
s0.attack = 1;
}
if ($t(((s0.image_index >= 29.5)))) { s0.image_index = 26; }
if ($t(((s0.timer > 230)))) { s0.x += ((((s0.timer - 230)) * $F.gn.call(s0,0.2))); }
}
s0.y += ((((s0.yy - s0.y)) * $F.gn.call(s0,0.0066)));
if ($t(((s0.state == 2)))) { s0.yy = $f.clamp.call(s0,$G.cursory,33,($B.room_height - 33)); } else { s0.yy = $f.clamp.call(s0,($B.room_height - $G.cursory),33,($B.room_height - 33)); }
s0.timer += $F.gn.call(s0,1);
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t(((s0.timer > 340)))) {
s0.xx = (((roomwidth - 125)) + $f.choose.call(s0,(-(20)),0,30));
s0.yy = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(105)),(-(70)),(-(35)),0,40));
s0.state = 1;
s0.timer = $f.random_range.call(s0,(-(120)),(-(60)));
s0.attack = 0;
s0.whooshTimer = 0;
}
}
if ($t((((s0.state == 4) || (s0.state == 5))))) {
if ($t(((s0.timer < 0)))) { s0.timer = 0; }
if ($t((((s0.x > ((roomwidth + 100))) && (s0.whooshTimer == 0))))) {
$F.s_play.call(s0,(158/*s_ragdoll_magic*/),0.66,0.8);
s0.whooshTimer = $f.choose.call(s0,1,2,3);
}
if ($t(((s0.timer < 120)))) {
if ($t(((s0.timer < 100)))) { s0.x += ((((s0.xx - s0.x)) * $F.gn.call(s0,0.0425))); }
if ($t(((s0.image_index >= 3.5)))) { s0.image_index = 0; }
} else {
if ($t(((s0.attack == 0)))) {
if ($t(((s0.image_index < 6)))) { s0.image_index = 6; }
$F.s_play.call(s0,(159/*s_ragdoll_skullofdeath*/),0.9,1);
s0.attack = 1;
s0.pushed = 1;
var yRaw = $f.floor.call(s0,(s0.y / 45));
s0.ds = $F.instance_create.call(s0,(s0.x - 55),(((yRaw * 45)) + 40),(101/*o_ragdoll_deathskull*/));
s0.ds.image_xscale = (-(1));
$G.shake = 6;
}
if ($t(((s0.image_index >= 9.5)))) { s0.image_index = 6; }
if ($t(((s0.timer > 240)))) { s0.x += ((((s0.timer - 240)) * $F.gn.call(s0,0.2))); }
}
s0.y += ((((((s0.yy + ((((s0.whooshTimer - 2)) * 40)))) - s0.y)) * $F.gn.call(s0,0.025)));
if ($t(((s0.state == 4)))) { s0.yy = $f.clamp.call(s0,$G.cursory,80,($B.room_height - 80)); } else { s0.yy = $f.clamp.call(s0,($B.room_height - $G.cursory),80,($B.room_height - 80)); }
s0.timer += $F.gn.call(s0,1);
s0.image_speed = $F.sped.call(s0,0.133,true);
if ($t(((s0.timer > 320)))) {
s0.xx = (((roomwidth - 125)) + $f.choose.call(s0,(-(20)),0,30));
s0.yy = (((($B.room_height / 2)) + 40) + $f.choose.call(s0,(-(105)),(-(70)),(-(35)),0,40));
s0.state = 1;
s0.timer = 0;
s0.attack = 0;
s0.whooshTimer = 0;
}
}
}
});
$EV("o_ragdoll_deathskull","Collision","o_baby",function(){ const s0 = this;
{
if ($t((((($X.other.hp > 0) && ($X.other.shadowDefense == 0)) && (!($t(s0.dead))))))) {
s0.boop = 1.66;
s0.hspeed = s0.image_xscale;
s0.timer = 30;
for (const s1 of $with(s0, ($X.other))) {
$F.hit_baby.call(s1,2000,$F.s_play.call(s1,(143/*s_whale_chew*/),1.2,1.4));
s0.boop = 1;
}
}
}
});
$EV("o_ragdoll_deathskull","Collision","o_enemy",function(){ const s0 = this;
{
if ($t((((($X.other.hp > 0) && (!($t($X.other.boss)))) && (!($t(s0.dead))))))) {
s0.boop = 1.66;
s0.hspeed = s0.image_xscale;
s0.timer = 30;
for (const s1 of $with(s0, ($X.other))) { $F.hit_enemy.call(s1,2000,(143/*s_whale_chew*/),"hitAnyways"); }
}
}
});
$EV("o_ragdoll_deathskull","Collision","o_tear",function(){ const s0 = this;
{
$F.s_play.call(s0,$X.other.hitsound,0.9,1.1);
$X.other.dead = true;
}
});
$EV("o_ragdoll_deathskull","Collision","o_tile",function(){ const s0 = this;
{
if ($t(((($X.other.hp > 0) && (!($t(s0.dead))))))) {
s0.boop = 1.66;
s0.hspeed = s0.image_xscale;
s0.timer = 30;
for (const s1 of $with(s0, ($X.other))) {
$F.hit_tile.call(s1,2000,$F.s_play.call(s1,(143/*s_whale_chew*/),1.2,1.4));
s0.boop = 1;
}
}
}
});
$EV("o_ragdoll_deathskull","Create","0",function(){ const s0 = this;
{
s0.boop = 2;
s0.timer = 0;
s0.dead = 0;
}
});
$EV("o_ragdoll_deathskull","Draw","0",function(){ const s0 = this;
{
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,(s0.image_xscale - (((s0.boop * 0.25) * s0.image_xscale))),(s0.image_yscale + ((s0.boop * 0.2))),s0.image_angle,s0.image_blend,s0.image_alpha);
}
});
$EV("o_ragdoll_deathskull","Step","0",function(){ const s0 = this;
{
s0.image_speed = $F.gn.call(s0,0.33);
if ($t(((!($t(s0.dead)))))) {
if ($t(((s0.image_index > 11.5)))) { s0.image_index = 0; }
if ($t(((s0.x < 221)))) {
$F.s_play.call(s0,(145/*s_summon*/),1.22,1.33);
s0.dead = true;
s0.boop = 2;
}
s0.hspeed += (((($F.gn.call(s0,(s0.image_xscale * 2.5)) - s0.hspeed)) * $F.gn.call(s0,0.05)));
} else {
if ($t(((s0.image_index < 12)))) { s0.image_index = 12; }
if ($t(((s0.image_index >= 21)))) { $f.instance_destroy.call(s0); }
s0.hspeed += ((((0 - s0.hspeed)) * $F.gn.call(s0,0.1)));
}
s0.depth = (($B.room_height - s0.y) - 30);
if ($t(((s0.boop > 0)))) { s0.boop -= $F.gn.call(s0,0.15); }
if ($t(((s0.timer > 0)))) { s0.timer -= $F.gn.call(s0,1); }
}
});
$EV("o_rail","Create","0",function(){ const s0 = this;
{
s0.image_speed = 0;
}
});
$EV("o_reward","Create","0",function(){ const s0 = this;
{
s0.toBrazil = false;
s0.limit = (s0.y + 1);
s0.timer = 0;
s0.scale = 1;
s0.trophyalpha = 1;
s0.spin = 0;
s0.timercards = 0;
s0.timercards2 = 0;
s0.choosencards = false;
s0.toShop = false;
s0.activeItem = (-(1));
s0.curseType = (-(1));
if ($t(((($G.bossLevel != "") && ($G.challengeType == 0))))) { s0.toShop = true; }
var loop = $G.loop;
var level = $G.level;
var possible_babies = $f.ds_list_size.call(s0,$oi(15).possiblebabies);
var can_have_more_babies = true;
if ($t((((((!($t(possible_babies))) || (loop >= 3)) || (((level % 4)) == 3)) || (level >= 12))))) { can_have_more_babies = false; }
if ($t((($t(((($G.challengeType > 0) || (!($t(can_have_more_babies)))))) && (!($t(s0.toShop))))))) { s0.choosencards = true; }
if ($t(((possible_babies < $G.options)))) { $G.options = possible_babies; }
s0.chooseChargerSound = false;
s0.chooseBCSound = false;
s0.chargerNeeded = false;
for (var i = 0; (i < 6); (i++)) {
if ($t((((!($t($oi(15).charger_alive[i]))) && (!($t($G.chargerToken))))))) { s0.chargerNeeded = true; }
}
s0.blackCandleNeeded = false;
if ($t((((($F.scr_count_curses.call(s0) > 0) && (level >= 12)) && (!($t($G.blackCandle))))))) { s0.blackCandleNeeded = true; }
var chapter = $f.ceil.call(s0,($G.level / 4));
s0.shopoptions = 0;
if ($t((s0.toShop))) { s0.shopoptions = (2 + chapter); }
for (var i = 0; (i < 4); (i++)) { (s0.choosesound ??= [])[i] = false; }
for (var i = 0; (i < s0.shopoptions); (i++)) { (s0.chooseshopsound ??= [])[i] = false; }
s0.chooseD6 = false;
s0.scroll = 0;
s0.scroll2 = 0;
s0.scroll3 = 0;
s0.music_calm = (-(1));
s0.mychoice = 0;
s0.D6Rolled = false;
s0.D6RolledShake = 0;
s0.soundcontinuebutton = false;
s0.eviltimer = 0;
s0.eviled = false;
if ($t(((($G.gSpeed != 1) && ($G.challengeType != 1))))) {
$G.gSpeed = 1;
$F.s_play.call(s0,(62/*s_speed_decrease*/),1,1);
}
s0.iHaveAnImportantAnnouncement = 0;
s0.importantTimer = 0;
if ($t((((($G.loop == 1) && ($G.level == 12)) && (!($t($oi(14).challengesUnlocked[$G.fState]))))))) { s0.iHaveAnImportantAnnouncement = 2; }
if ($t((((($G.loop == 2) && ($G.level == 12)) && (!($t($oi(14).hardmodeUnlocked[$G.fState]))))))) { s0.iHaveAnImportantAnnouncement = 1; }
s0.draw_options = false;
s0.depth = ($oi(15).depth + 1);
}
});
$EV("o_reward","Draw","0",function(){ const s0 = this;
{
s0.dist = (((s0.limit - s0.y)) / 300);
if ($t(((!($t(s0.toBrazil)))))) {
var xs = (((1 - s0.dist)) * s0.image_xscale);
var ys = (((1 - s0.dist)) * s0.image_yscale);
var alpha = ((((0.33 - ((0.33 * s0.dist)))) * s0.image_alpha) * s0.image_xscale);
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.limit,xs,ys,0,s0.image_blend,alpha);
}
s0.spin += 0.33;
if ($t(((s0.activeItem >= 1000)))) {
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,s0.x,(s0.y - ((s0.scale * 6))),(s0.scale * 0.8),(s0.scale * 0.8),s0.spin,s0.image_blend,(((s0.scale - 1)) * 0.66));
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,s0.x,(s0.y - ((s0.scale * 6))),(s0.scale * 0.8),(s0.scale * 0.8),(-(s0.spin)),s0.image_blend,(((s0.scale - 1)) * 0.33));
$f.draw_sprite_ext.call(s0,(7/*ui_item_active*/),(s0.activeItem - 1000),s0.x,(s0.y - 15),s0.scale,s0.scale,s0.image_angle,s0.image_blend,s0.trophyalpha);
} else {
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,s0.x,(s0.y - 25),s0.scale,s0.scale,s0.spin,s0.image_blend,(((s0.scale - 1)) * 0.66));
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,s0.x,(s0.y - 25),s0.scale,s0.scale,(-(s0.spin)),s0.image_blend,(((s0.scale - 1)) * 0.33));
$f.draw_sprite_ext.call(s0,s0.sprite_index,0,s0.x,(s0.y - 15),s0.scale,s0.scale,s0.image_angle,s0.image_blend,s0.trophyalpha);
}
if ($t(((s0.timer > 90)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,16777215,(((s0.timer - 90)) * 0.005)); }
if ($t(((s0.timer > 280)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,(((s0.timer - 280)) * 0.1)); }
if ($t((((s0.timercards > 0) && (!($t(s0.eviled))))))) {
if ($t(((!($t(s0.toShop)))))) {
s0.scroll += 0.25;
if ($t(((s0.scroll > 400)))) { s0.scroll = 0; }
s0.scroll2 += 0.5;
if ($t(((s0.scroll2 > 400)))) { s0.scroll2 = 0; }
s0.scroll3 += 1;
if ($t(((s0.scroll3 > 400)))) { s0.scroll3 = 0; }
$f.event_user.call(s0,0);
} else {
$f.event_user.call(s0,1);
}
}
if ($t((((s0.iHaveAnImportantAnnouncement > 0) && (s0.importantTimer > 1))))) {
var image = (43/*ui_announcement*/);
var annScale = 1;
if ($t(((s0.importantTimer < 5)))) { annScale = (1 + ((((5 - s0.importantTimer)) * 0.66))); }
if ($t(((s0.importantTimer > 200)))) { annScale = (1 + ((((s0.importantTimer - 200)) * 0.66))); }
var annAlpha = 1;
if ($t(((s0.importantTimer < 5)))) { annAlpha = (s0.importantTimer * 0.2); }
if ($t(((s0.importantTimer > 200)))) { annAlpha = (((210 - s0.importantTimer)) / 10); }
if ($t(((s0.timer > 280)))) { $F.draw_rectangle_plain.call(s0,0,0,$B.room_width,$B.room_height,0,annAlpha); }
var offx = 0;
if ($t((((s0.importantTimer >= 5) && (s0.importantTimer < 25))))) {
if ($t(((((s0.importantTimer % 4)) == 0)))) { offx = (((25 - s0.importantTimer)) * 0.133); } else { offx = ((-(((25 - s0.importantTimer)))) * 0.133); }
}
$f.draw_sprite_ext.call(s0,image,(s0.iHaveAnImportantAnnouncement - 1),((($B.room_width / 2)) + offx),($B.room_height / 2),annScale,annScale,0,(16777215),annAlpha);
}
}
});
$EV("o_reward","Draw","64",function(){ const s0 = this;
{
if ($t(((s0.D6RolledShake > 50)))) { $F.draw_rectangle_plain.call(s0,0,0,$f.display_get_gui_width.call(s0),$f.display_get_gui_height.call(s0),16777215,(((s0.D6RolledShake - 50)) * 0.1)); }
}
});
$EV("o_reward","Other","10",function(){ const s0 = this;
{
var d6_x = ((((($B.room_width / 2)) - ((40 * $G.options))) - 27) - ((27 * (($F.scr_count_possible_babies.call(s0) > 0)))));
var d6_y = ((((($B.room_height / 2)) - 50)) + ((15 * s0.timercards)));
var crystal_ball = $F.check_item.call(s0,0,(8));
if ($t((($f.ds_list_size.call(s0,$oi(15).possiblebabies) > 0)))) {
var xoffset = ((($G.view_width_val - 640)) / 2);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),0,xoffset,s0.scroll,1,1,0,(16777215),s0.timercards);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),0,xoffset,(s0.scroll - 400),1,1,0,(16777215),s0.timercards);
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),1,xoffset,s0.scroll2,1,1,0,(16777215),(s0.timercards * 0.25));
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),1,xoffset,(s0.scroll2 - 400),1,1,0,(16777215),(s0.timercards * 0.25));
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),2,xoffset,s0.scroll3,1,1,0,(16777215),(s0.timercards * 0.25));
$f.draw_sprite_ext.call(s0,(37/*ui_back_bigcard_stars*/),2,xoffset,(s0.scroll3 - 400),1,1,0,(16777215),(s0.timercards * 0.25));
$F.text.call(s0,($B.room_width / 2),(86 + ((15 * s0.timercards))),$F.loc.call(s0,"chooseCard"),16777215,s0.timercards);
}
if ($t(($F.check_item.call(s0,0,(20))))) {
var rx = ((((($B.room_width / 2)) - ((40 * $G.options))) - 27) - ((27 * (($f.ds_list_size.call(s0,$oi(15).possiblebabies) > 0)))));
var ry = ((((($B.room_height / 2)) - 50)) + ((15 * s0.timercards)));
var d6index = 0;
if ($t((((((($G.cursorx > rx) && ($G.cursorx < ((rx + 45)))) && ($G.cursory > ry)) && ($G.cursory < ((ry + 45)))) && (!($t(s0.D6Rolled))))))) {
$F.text.call(s0,(rx + 21),(ry + 56),$F.loc.call(s0,"reroll"),16777215,s0.timercards);
d6index = 1;
}
if ($t((s0.D6Rolled))) { d6index = 2; }
var D6shake = 0;
if ($t(((s0.D6RolledShake > 0)))) {
if ($t(((((s0.D6RolledShake % 4)) == 0)))) { D6shake = (s0.D6RolledShake * 0.025); } else { D6shake = (s0.D6RolledShake * (-(0.025))); }
}
var D6glow = (((s0.D6RolledShake - 30)) * 0.066);
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,((rx + D6shake) + 22),(ry + 22),D6glow,D6glow,s0.spin,s0.image_blend,D6glow);
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,((rx + D6shake) + 22),(ry + 22),D6glow,D6glow,(-(s0.spin)),s0.image_blend,D6glow);
$f.draw_sprite_ext.call(s0,(35/*ui_D6*/),d6index,(rx + D6shake),ry,1,1,0,(16777215),s0.timercards);
}
if ($t(((!($t($f.ds_list_empty.call(s0,$oi(15).possiblebabies))))))) {
var pos = 0;
for (var i = 0; (i < $G.options); (i++)) {
var chosen = s0.timercards;
if ($t(((i == s0.mychoice)))) { chosen = s0.timercards2; }
var baby = $f.ds_list_find_value.call(s0,$oi(15).possiblebabies,i);
if ($t(($F.__is_undefined_override.call(s0,baby)))) { continue; }
var xx = (((((($B.room_width / 2)) + 16) + ((80 * (pos++))))) - ((40 * $G.options)));
var yy = ((((($B.room_height / 2)) - 50)) + ((15 * s0.timercards)));
var last = (i == (($G.options - 1)));
var unknown = ($t(last) || $t($F.check_curse.call(s0,1)));
var startype = 0;
if ($t(($f.point_in_circle.call(s0,$G.cursorx,$G.cursory,(xx + 30),(yy + 30),30)))) { startype = 1; }
var hidden = ((!($t(s0.choosencards))) && $t((($t($F.check_curse.call(s0,1)) || (i == (($G.options - 1)))))));
var txt = $F.loc.call(s0,("cardName" + $f.string.call(s0,baby)));
if ($t(((((i == (($G.options - 1))) && (!($t(s0.choosencards)))) && (!($t(crystal_ball))))))) { txt = "???"; }
var txt2 = $F.loc.call(s0,("cardDescription" + $f.string.call(s0,baby)));
if ($t(((!($t($oi(14).unlockedbabydescription[baby])))))) { txt2 = $F.loc.call(s0,"unknown"); }
if ($t(((($t(last) && (!($t(s0.choosencards)))) && (!($t(crystal_ball))))))) { txt2 = ""; }
$f.draw_sprite_ext.call(s0,(33/*ui_back_bigcard*/),(startype + ((hidden * 2))),xx,yy,1,1,0,(16777215),chosen);
if ($t(((((!($t(hidden))) || $t(s0.choosencards)) || $t(crystal_ball))))) {
$f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(baby - 1),xx,yy,1,1,0,(16777215),chosen);
$F.draw_price.call(s0,xx,yy,$F.get_baby_data.call(s0,"price",baby),16777215,chosen,1);
} else {
txt = $F.loc.call(s0,"cardName0");
txt2 = $F.loc.call(s0,"unknown");
}
if ($t((startype))) {
$F.text.call(s0,($B.room_width / 2),(yy + 74),txt,16777215,chosen);
$F.text.call(s0,($B.room_width / 2),(yy + 88),txt2,8421504,chosen);
}
if ($t((($t((($t(last) || $t($F.check_curse.call(s0,1))))) && (!($t(crystal_ball))))))) { $f.draw_sprite_ext.call(s0,(33/*ui_back_bigcard*/),(startype + 4),xx,yy,1,1,0,(16777215),s0.timercards); }
}
}
if ($t((($f.ds_list_size.call(s0,$oi(15).possiblebabies) > 0)))) {
for (var i = 0; (i < $f.ds_list_size.call(s0,$oi(15).availablebabies)); i += 1) {
var babyType = $f.ds_list_find_value.call(s0,$oi(15).availablebabies,i);
if ($t(((babyType == 999)))) {
$f.draw_sprite_ext.call(s0,(5/*ui_item_tier1*/),13,(0 + ((35 * i))),($B.room_height - 45),1,1,0,(16777215),s0.timercards2);
if ($t(($F.check_item.call(s0,0,8)))) { $f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),($G.babyInTheMysteryGift - 1),(0 + ((35 * i))),($B.room_height - 45),1,1,0,(16777215),(0.66 * s0.timercards2)); }
} else {
$f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(babyType - 1),(0 + ((35 * i))),($B.room_height - 45),1,1,0,(16777215),s0.timercards2);
}
}
}
if ($t(((!($t(s0.choosencards)))))) {
for (var i = 0; (i < $G.options); i += 1) {
var xx = (((((($B.room_width / 2)) + 16) + ((80 * i)))) - ((40 * $G.options)));
var yy = ((((($B.room_height / 2)) - 50)) + ((15 * s0.timercards)));
var choice = $f.ds_list_find_value.call(s0,$oi(15).possiblebabies,i);
if ($t(((((($G.cursorx > ((xx - 6))) && ($G.cursorx < ((xx + 60)))) && ($G.cursory > ((yy - 6)))) && ($G.cursory < ((yy + 60))))))) {
if ($t(((s0.choosesound[i] == false)))) {
(s0.choosesound ??= [])[i] = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t((($t($F.mouse_ui_clicked.call(s0)) && (!($t(s0.choosencards))))))) {
$F.s_play.call(s0,(207/*s_choosebigcard*/),1,1);
s0.mychoice = i;
$f.ds_list_add.call(s0,$oi(15).availablebabies,choice);
$F.unlock_baby_desc.call(s0,choice);
if ($t(((choice == 39)))) { $F.unlock_baby_desc.call(s0,38); }
if ($t((($t((((i < (($G.options - 1))) && (!($t($F.check_curse.call(s0,1))))))) || $t($F.check_item.call(s0,0,8)))))) { $G.hiddenOptionsOnly = false; }
s0.choosencards = true;
}
} else {
(s0.choosesound ??= [])[i] = false;
}
}
if ($t(($F.check_item.call(s0,0,(20))))) {
var rx = d6_x;
var ry = d6_y;
if ($t(((((($G.cursorx > rx) && ($G.cursorx < ((rx + 45)))) && ($G.cursory > ry)) && ($G.cursory < ((ry + 45))))))) {
if ($t(((!($t(s0.chooseD6)))))) {
if ($t(((!($t(s0.D6Rolled)))))) {
$F.s_play.call(s0,(208/*s_chooseD6*/),0.8,1);
s0.D6RolledShake = 30;
}
s0.chooseD6 = true;
}
if ($t((($t($F.mouse_ui_clicked.call(s0)) && (!($t(s0.D6Rolled))))))) {
for (let $r1 = 0, $r1n = ($G.options); $r1 < $r1n; $r1++) { $f.ds_list_delete.call(s0,$oi(15).possiblebabies,0); }
var possible = $F.scr_count_possible_babies.call(s0);
if ($t(((possible < $G.options)))) {
$G.options = possible;
if ($t(((!($t(possible)))))) {
$f.audio_stop_all.call(s0);
s0.eviltimer = 180;
s0.eviled = true;
}
}
$F.s_play.call(s0,(209/*s_useD6*/),1,1);
$F.s_play.call(s0,(30/*s_boom*/),1,1);
s0.D6RolledShake = 60;
s0.D6Rolled = true;
}
} else {
s0.chooseD6 = false;
}
}
}
;
}
});
$EV("o_reward","Other","11",function(){ const s0 = this;
{
var _timer = s0.timercards;
var w = $G.view_width_val;
var h = $G.view_height_val;
$f.draw_clear.call(s0,(0));
var txt2 = 16777215;
if ($t(((!($t($G.money)))))) { txt2 = 8421504; }
$f.draw_sprite_ext.call(s0,(14/*ui_heart*/),1,25,21,1,1,0,s0.image_blend,s0.timercards);
$f.draw_set_halign.call(s0,(0));
$F.text.call(s0,35,20,$f.round.call(s0,$oi(15).smoothmoney),txt2,s0.timercards);
var startype = 0;
if ($t(($f.point_in_rectangle.call(s0,$G.cursorx,$G.cursory,(w - 126),(h - 64),w,h)))) { startype = 1; }
if ($t((startype))) {
if ($t(((!($t(s0.soundcontinuebutton)))))) {
s0.soundcontinuebutton = true;
$F.s_play.call(s0,(194/*s_scroll*/),0.8,1);
}
if ($t(($F.mouse_ui_clicked.call(s0)))) {
$F.s_play.call(s0,(207/*s_choosebigcard*/),1,1);
s0.choosencards = true;
}
} else {
s0.soundcontinuebutton = false;
}
$f.draw_sprite_ext.call(s0,(32/*ui_continue_button*/),startype,w,h,1,1,0,(16777215),s0.timercards);
$f.draw_set_halign.call(s0,(1));
for (const s1 of $with(s0, ((7/*o_pickup_item*/)))) {
s1.depth = (s0.depth - 1);
s1.x = s1.xstart;
s1.y = (((s1.ystart - 15)) + ((_timer * 15)));
s1.image_alpha = _timer;
var mouseon = 0.5;
var col = 65535;
var col2 = 65535;
if ($t((s1.cursed))) {
col = 13589899;
col2 = 13589899;
} else { if ($t(((s1.tier == (-(1)))))) {
col = 3092440;
col2 = 3092440;
} else { if ($t(((s1.tier == 1)))) {
col = 3092440;
} } }
if ($t((s1.hover))) {
var name = $F.loc.call(s1,((("it" + $f.string.call(s1,(s1.tier + 1))) + "name") + $f.string.call(s1,s1.item)));
var desc = $F.loc.call(s1,((("it" + $f.string.call(s1,(s1.tier + 1))) + "description") + $f.string.call(s1,s1.item)));
$F.text.call(s1,($G.view_width_val / 2),((($G.view_height_val / 2)) + 26),name,col,_timer);
$F.text.call(s1,($G.view_width_val / 2),((($G.view_height_val / 2)) + 40),desc,8421504,_timer);
mouseon = 1;
}
$f.draw_sprite_ext.call(s1,(34/*ui_biglight*/),1,(s1.x + 22),((-(15)) + ((15 * _timer))),1,1,0,(65535),_timer);
if ($t(((!($t(s1.soldout)))))) { $f.draw_sprite_ext.call(s1,(34/*ui_biglight*/),0,(s1.x + 22),((-(15)) + ((15 * _timer))),((_timer * 0.8) * ((0.5 + mouseon))),1,0,col2,((_timer * ((0.5 + mouseon))) * 0.25)); }
}
for (const s1 of $with(s0, ((10/*o_curse_popup*/)))) { s1.depth = (s0.depth - 2); }
}
});
$EV("o_reward","Other","12",function(){ const s0 = this;
{
var items_t1 = $f.ds_list_size.call(s0,$oi(15).possibleitemsTier1);
var items_t2 = $f.ds_list_size.call(s0,$oi(15).possibleitemsTier2);
var pool_size = (items_t1 + items_t2);
var items = [];
var count = 0;
var step = 96;
for (let $r1 = 0, $r1n = (s0.shopoptions); $r1 < $r1n; $r1++) {
var _item = undefined;
var _tier = 0;
items_t1 = $f.ds_list_size.call(s0,$oi(15).possibleitemsTier1);
items_t2 = $f.ds_list_size.call(s0,$oi(15).possibleitemsTier2);
if ($t((($t(((((count >= ((s0.shopoptions - 1))) && ($f.random.call(s0,1) < 0.5)) && $t(items_t2)))) || $t((((count >= ((s0.shopoptions - 2))) && ($G.level >= 12)))))))) {
_item = $F.scr_list_shuffle_pop.call(s0,$oi(15).possibleitemsTier2);
_tier = 1;
} else { if ($t((items_t1))) {
_item = $F.scr_list_shuffle_pop.call(s0,$oi(15).possibleitemsTier1);
_tier = 0;
} }
if ($t(((_item != undefined)))) {
$f.array_push.call(s0,items,[_item,_tier]);
(count++);
}
}
if ($t((s0.chargerNeeded))) {
$f.array_push.call(s0,items,[(0),(-(1))]);
(count++);
}
if ($t((s0.blackCandleNeeded))) {
$f.array_push.call(s0,items,[(1),(-(1))]);
(count++);
}
if ($t(((((count == 0) && (!($t(items_t1)))) && (!($t(items_t2))))))) {
s0.choosencards = true;
s0.toShop = false;
return;
}
step -= (($f.max.call(s0,(count - 5)) * 10));
var w = ($B.room_width / 2);
var xpos = (w - ((count * ((step / 2)))));
var curse = (-(1));
if ($t(((!($t(count)))))) {
s0.choosencards = true;
s0.toShop = false;
}
if ($t((((count > 1) && ($f.random.call(s0,1) < 0.45))))) { curse = $f.irandom.call(s0,(count - ((s0.chargerNeeded + s0.blackCandleNeeded)))); }
for (var i = 0; (i < count); (i++)) {
var _item = items[i];
var _id = _item[0];
var _tier = _item[1];
for (const s1 of $with(s0, ($F.instance_create.call(s0,(xpos + 22),((($G.view_height_val / 2)) - 65),(7/*o_pickup_item*/))))) {
s1.tier = _tier;
s1.item = _id;
s1.cursed = (curse == i);
s1.fixed_price = false;
$f.event_perform.call(s1,(3),(0));
}
xpos += step;
}
;
}
});
$EV("o_reward","Step","0",function(){ const s0 = this;
{
s0.t1Price = (33 - (($F.check_item.call(s0,1,1) * 11)));
s0.t2Price = (99 - (($F.check_item.call(s0,1,1) * 33)));
if ($t(((s0.eviltimer > 0)))) { s0.eviltimer -= 1; }
if ($t((((s0.eviltimer > 5) && (s0.eviltimer < 10))))) { s0.choosencards = true; }
if ($t(((s0.music_calm != (-(1)))))) {
$f.audio_sound_gain.call(s0,s0.music_calm,($G.volumeMusic * s0.timercards),0);
$f.audio_sound_pitch.call(s0,s0.music_calm,1.066);
}
if ($t(((!($t(s0.toBrazil)))))) {
if ($t(((s0.y < s0.limit)))) {
s0.gravity = 0.033;
} else {
s0.gravity = 0;
s0.speed = 0;
}
if ($t((((($t($F.mouse_ui_clicked.call(s0)) && $t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0))) && (!($t($f.instance_exists.call(s0,(114/*achievement*/)))))) && ($G.gameover == 0))))) {
for (const s1 of $with(s0, ((104/*o_reward*/)))) {
if ($t(((s1.id == s0.id)))) { continue; }
s1.a = $F.instance_create.call(s1,s1.x,(s1.y + 18),(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s1,(12/*s_baby_summon*/),0.9,1.05);
$f.instance_destroy.call(s1);
}
$G.mouse_type = 0;
s0.toBrazil = true;
if ($t((((!($t($oi(14).challengeCompleted[$G.challengeType]))) && ($G.challengeType > 0))))) { ($oi(14).challengeCompleted ??= [])[$G.challengeType] = $F.save_data.call(s0,("challengeCompleted" + $f.string.call(s0,$G.challengeType)),true); }
if ($t(((s0.activeItem >= 1000)))) {
if ($t((($f.ds_list_size.call(s0,$oi(15).myitemsActive) < 1)))) { $G.currentActive = s0.activeItem; }
$F.unlock_item_desc.call(s0,2,(s0.activeItem - 1000));
$f.ds_list_add.call(s0,$oi(15).myitemsActive,s0.activeItem);
}
$f.audio_stop_all.call(s0);
if ($t(((!($t($G.fastMode)))))) { $F.s_play.call(s0,(204/*s_pickup_trophy*/),1,1); }
$F.s_play.call(s0,(205/*s_pickup_trophy2*/),1,1);
$oi(15).winalpha = 1;
}
s0.depth = ($B.room_height - s0.y);
} else {
if ($t((((s0.timer < 330) || $t(s0.choosencards))))) { (s0.timer++); }
s0.x += (((((($B.room_width / 2)) - s0.x)) * 0.01));
s0.y += (((((((($B.room_height / 2)) + 15)) - s0.y)) * 0.01));
if ($t(((s0.scale < 2)))) { s0.scale += 0.025; }
for (s0.i = 0; (s0.i < (($G.maxwaves / 10))); s0.i += 1) {
if ($t(((s0.timer == ((10 + ((12 * s0.i)))))))) {
for (const s1 of $with(s0, ((54/*o_baby_LostSoul*/)))) {
if ($t(((!($t($G.fastMode)))))) {
$f.audio_stop_sound.call(s1,(27/*s_pickup_dime*/));
$F.s_play.call(s1,(27/*s_pickup_dime*/),(1 + ((s0.i * 0.02))),(1 + ((s0.i * 0.02))));
}
s1.coin = $F.drop_coin.call(s1,false);
s1.coin.toBrazil = true;
s1.coin.value = 5;
s1.coin.sprite_index = (58/*pickup_nickel*/);
if ($t(((s1.strong == 2)))) {
s1.coin.value = 10;
s1.coin.sprite_index = (59/*pickup_dime*/);
}
s1.boop = 2;
if ($t(((s0.i == (((($G.maxwaves / 10)) - 1)))))) {
s1.a = $F.instance_create.call(s1,s1.x,s1.y,(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$F.unlock_baby_desc.call(s1,32);
s1.packed = true;
$f.instance_destroy.call(s1);
}
}
}
}
for (s0.i = 0; (s0.i < 6); s0.i += 1) {
if ($t(((s0.timer == ((60 + ((15 * s0.i)))))))) {
for (const s1 of $with(s0, ((109/*o_charger*/)))) {
if ($t(((s1.myepicchargernumber == s0.i)))) {
if ($t(((!($t($G.noCoins)))))) {
$F.s_play.call(s1,(25/*s_pickup_penny*/),(1 + ((s0.i * 0.025))),(1 + ((s0.i * 0.025))));
s1.coin = $F.drop_coin.call(s1,false);
s1.coin.toBrazil = true;
if ($t((((($G.level == 3) || ($G.level == 7)) || ($G.level == 11))))) {
s1.coin.value = 5;
s1.coin.sprite_index = (58/*pickup_nickel*/);
}
}
s1.a = $F.instance_create.call(s1,s1.x,s1.y,(105/*explosion*/));
s1.a.sprite_index = (184/*poof_baby*/);
$f.instance_destroy.call(s1);
}
}
}
}
if ($t((((s0.timer == 90) && (!($t($G.fastMode))))))) { $F.s_play.call(s0,(206/*s_lightfill*/),1,1); }
if ($t(((s0.timer > 180)))) { s0.trophyalpha -= 0.005; }
if ($t(((s0.timer >= 280)))) { $F.clear_room.call(s0); }
if ($t((((s0.iHaveAnImportantAnnouncement > 0) && (s0.timer >= 320))))) {
s0.timer = 320;
s0.importantTimer += 1;
if ($t(((s0.importantTimer == 1)))) { $F.s_play.call(s0,(66/*s_announcement*/),1,1); }
if ($t(((s0.importantTimer == 5)))) { $F.s_play.call(s0,(67/*s_shadowShield_block*/),1,1); }
if ($t(((s0.importantTimer > 240)))) {
if ($t(((s0.iHaveAnImportantAnnouncement == 1)))) { ($oi(14).hardmodeUnlocked ??= [])[$G.fState] = $F.save_data.call(s0,"hardmodeUnlocked",true); }
if ($t(((s0.iHaveAnImportantAnnouncement == 2)))) { ($oi(14).challengesUnlocked ??= [])[$G.fState] = $F.save_data.call(s0,"challengesUnlocked",true); }
s0.iHaveAnImportantAnnouncement = 0;
}
}
if ($t((((s0.timer == 329) && (!($t(s0.choosencards))))))) {
s0.music_calm = $f.audio_play_sound.call(s0,($t(s0.toShop) ? (227/*mus_shop*/) : (226/*mus_calm*/)),1,1);
if ($t((s0.toShop))) { $f.event_user.call(s0,2); }
s0.draw_options = true;
$F.s_play.call(s0,(202/*s_bookpageturn*/),1,1);
}
if ($t(((s0.timer >= 330)))) {
if ($t((s0.choosencards))) {
s0.timercards += ((((0 - s0.timercards)) * 0.05));
if ($t(((s0.timer > 410)))) {
if ($t((($G.challengeType > 0)))) { $f.game_restart.call(s0); }
s0.timercards2 += ((((0 - s0.timercards2)) * 0.2));
}
} else {
s0.timercards += ((((1 - s0.timercards)) * 0.05));
s0.timercards2 += ((((1 - s0.timercards2)) * 0.05));
}
}
if ($t(((s0.timer >= 420)))) {
for (const s1 of $with(s0, ((7/*o_pickup_item*/)))) { $f.instance_destroy.call(s1); }
$F.start_new_level.call(s0);
$f.instance_destroy.call(s0);
}
s0.gravity = 0;
s0.speed = 0;
s0.depth = (-(1000001));
}
if ($t(((s0.D6RolledShake > 0)))) { s0.D6RolledShake -= 1; }
if ($t(((!($t(s0.iHaveAnImportantAnnouncement)))))) {
if ($t((((((s0.timer > 0) && (s0.timer < 329)) && $t($G.fastMode)) && ((($f.round.call(s0,s0.timer) % 5)) <= 2))))) { $f.event_perform.call(s0,(3),(0)); }
}
}
});
$EV("o_rocket","Create","0",function(){ const s0 = this;
{
s0.timer = 30;
s0.image_speed = 0;
}
});
$EV("o_rocket","Draw","0",function(){ const s0 = this;
{
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,s0.y,(1 - ((s0.timer / 30))),(1 - ((s0.timer / 30))),0,s0.image_blend,0.33);
var offset = 1;
if ($t(((s0.x > (($B.room_width / 2)))))) { offset = (-(1)); }
$f.draw_sprite_ext.call(s0,s0.sprite_index,0,(s0.x + (((s0.timer * 20) * offset))),(s0.y - ((s0.timer * 10))),1,1,((-(60)) * offset),s0.image_blend,1);
$f.draw_sprite_ext.call(s0,s0.sprite_index,1,(s0.x + (((s0.timer * 20) * offset))),(s0.y - ((s0.timer * 10))),1,1,((-(60)) * offset),(4235519),1);
}
});
$EV("o_rocket","Step","0",function(){ const s0 = this;
{
s0.depth = (($B.room_height - s0.y) - 45);
s0.timer -= $F.gn.call(s0,1);
if ($t(((s0.timer <= 0)))) {
$F.instance_explode.call(s0,false,true,true,false,(11/*s_bbf_explosion*/));
$f.instance_destroy.call(s0);
}
}
});
$EV("o_shapeshifter_control","Create","0",function(){ const s0 = this;
{
s0.hover = 0;
s0.popy = 0;
s0.popx = 0;
s0.near = 0;
s0.clicked = false;
}
});
$EV("o_shapeshifter_control","Draw","0",function(){ const s0 = this;
{
var col = 16777215;
if ($t((s0.popy))) { col = 8421504; }
$f.draw_sprite_ext.call(s0,(2/*ui_card_back*/),0,s0.x,(s0.y + s0.popy),1,1,0,col,1);
$f.draw_sprite_ext.call(s0,(5/*ui_item_tier1*/),19,s0.x,(s0.y + s0.popy),1,1,0,col,1);
}
});
$EV("o_shapeshifter_control","Step","0",function(){ const s0 = this;
{
var index = (-(1));
var dist = 0;
if ($t(((!($t($G.is_mobile_val)))))) { return; }
s0.x = (s0.xstart - s0.popx);
s0.depth = ($oi(15).depth - 1);
if ($t(((($G.mouse_type > 1) && ($G.mouse_type < 1000))))) { s0.popx = $f.lerp.call(s0,s0.popx,86,0.4); } else { s0.popx = $f.lerp.call(s0,s0.popx,0,0.2); }
index = $F.get_nearest_touch.call(s0);
var mx = $f.device_mouse_x.call(s0,index);
var my = $f.device_mouse_y.call(s0,index);
s0.near = ($f.distance_to_point.call(s0,mx,my) <= 16);
s0.clicked = false;
if ($t((($t(s0.near) && $t($F.mouse_ui_clicked.call(s0)))))) {
if ($t(((!($t($f.audio_is_playing.call(s0,(188/*s_baby_fail*/)))))))) { $F.s_play.call(s0,(188/*s_baby_fail*/),0.9,1); }
s0.hover = true;
s0.clicked = true;
s0.popy = 5;
}
if ($t(((!($t(s0.near)))))) { s0.hover = false; }
s0.popy = $f.lerp.call(s0,s0.popy,0,0.2);
}
});
$EV("o_sorbet","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_sorbet","Create_0");
s0.maxhp = 300;
s0.hp = 300;
s0.image_speed = 0;
s0.image_xscale = $f.choose.call(s0,(-(1)),1);
s0.trappedbaby = $F.randomize_shoottype.call(s0,false);
if ($t((($f.irandom.call(s0,3) < 2)))) { s0.trappedbaby = (-(1)); }
s0.trappedbabyhp = (-(1));
s0.trappedbabystrong = (-(1));
s0.trappedbabyexcited = (-(1));
s0.trappedbabyxscale = 1;
s0.trappedbabysmart = (-(1));
s0.trappedbabyshoottype = s0.trappedbaby;
s0.trappedbabyspriteindex = (-(1));
s0.trappedbabyimageindex = (-(1));
s0.trappedbabystage = (-(1));
}
});
$EV("o_sorbet","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_sorbet","Step_0");
if ($t(((((s0.hp / s0.maxhp)) > 0.75)))) { s0.image_index = 0; } else { if ($t(((((s0.hp / s0.maxhp)) > 0.5)))) { s0.image_index = 1; } else { if ($t(((((s0.hp / s0.maxhp)) > 0.25)))) { s0.image_index = 2; } else { if ($t(((((s0.hp / s0.maxhp)) > 0)))) { s0.image_index = 3; } else { s0.image_index = 4; } } } }
if ($t(((($oi(15).totalwaves == $G.maxwaves) && ($F.charmed_enemies.call(s0,(-(1)),0) <= 0))))) { $F.hit_tile.call(s0,2000,(-(1))); }
}
});
$EV("o_spawn_control","Create","0",function(){ const s0 = this;
{
s0.points = 0;
s0.timer = 0;
}
});
$EV("o_spike","Create","0",function(){ const s0 = this;
{
s0.image_speed = 0;
}
});
$EV("o_spike","Step","0",function(){ const s0 = this;
{
var bitch = (-(4));
bitch = $f.collision_rectangle.call(s0,s0.x,(s0.y + 10),(s0.x + 45),(s0.y + 35),(81/*o_enemy*/),false,true);
if ($t(((((bitch != (-(4))) && (!($t(bitch.flying)))) && (!($t(bitch.boss))))))) { s0.image_index += ((((5 - s0.image_index)) * $F.gn.call(s0,0.1))); } else { s0.image_index += ((((0 - s0.image_index)) * $F.gn.call(s0,0.1))); }
}
});
$EV("o_spot","Collision","o_spot_grid",function(){ const s0 = this;
{
if ($t(((!($t(s0.minecart)))))) {
for (const s1 of $with(s0, ($X.other))) {
if ($t(((!($t(s1.minecart)))))) {
if ($t(((s1.object_index == (6/*o_spot_grid*/))))) { $f.instance_destroy.call(s1); }
}
}
}
}
});
$EV("o_spot","Destroy","0",function(){ const s0 = this;
{
$F.instance_create.call(s0,s0.x,s0.y,(6/*o_spot_grid*/));
}
});
$EV("o_spot","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_spot","Draw_0");
var babybehind = $f.collision_rectangle.call(s0,(((s0.x + 22)) - 50),(((s0.y + 40)) - 5),((s0.x + 22) + 5),((s0.y + 40) + 5),(23/*o_baby*/),false,true);
if ($t(((($G.mouse_type == 1014) && (s0.memoryOfTheFallen != (-(1))))))) {
if ($t(($G.GFX))) {
$f.shader_set.call(s0,(0/*shBlackNWhite*/));
$f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(s0.memoryOfTheFallen - 1),s0.x,s0.y,1,1,s0.image_angle,(16777215),s0.image_alpha);
$f.shader_reset.call(s0);
} else {
$f.draw_sprite_ext.call(s0,(4/*ui_card_choose*/),(s0.memoryOfTheFallen - 1),s0.x,s0.y,1,1,s0.image_angle,(16777215),s0.image_alpha);
}
}
if ($t((($t($f.position_meeting.call(s0,$G.cursorx,$G.cursory,s0)) && ($G.challengeType == 6))))) { $F.place_baby_ShapeShifter.call(s0,1); }
}
});
$EV("o_spot","Mouse","10",function(){ const s0 = this;
{
s0.mouse_enter = true;
}
});
$EV("o_spot","Mouse","11",function(){ const s0 = this;
{
s0.mouse_enter = false;
}
});
$EV("o_spot","Mouse","54",function(){ const s0 = this;
{
$f.event_perform.call(s0,(6),(56));
}
});
$EV("o_spot","Mouse","56",function(){ const s0 = this;
{
if ($t((s0.touchedByMouse))) {
var rail = $f.instance_nearest.call(s0,s0.x,s0.y,(72/*o_rail*/));
if ($t(((rail != (-(4)))))) {
s0.actualX = rail.x;
s0.actualY = rail.y;
}
$F.s_play.call(s0,(50/*s_minecart2*/),0.8,1);
s0.touchedByMouse = false;
}
}
});
$EV("o_spot","Mouse","7",function(){ const s0 = this;
{
if ($t(((!($t($G.is_mobile_val)))))) { $f.event_user.call(s0,1); }
}
});
$EV("o_spot","Other","11",function(){ const s0 = this;
{
if ($t((s0.touchedByMouse))) {
var rail = $f.instance_nearest.call(s0,s0.x,s0.y,(72/*o_rail*/));
if ($t(((rail != (-(4)))))) {
s0.actualX = rail.x;
s0.actualY = rail.y;
}
$F.s_play.call(s0,(50/*s_minecart2*/),0.8,1);
s0.touchedByMouse = false;
}
if ($t(((($G.mouse_type > 1) && ($G.mouse_type < 1000))))) {
if ($t((($G.challengeType != 6)))) {
$F.place_baby.call(s0,22,40,$G.mouse_type,true,true);
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
$f.instance_destroy.call(s0);
} else {
$F.place_baby_ShapeShifter.call(s0,0);
}
} else { if ($t((($G.mouse_type == 1)))) {
$G.mouse_type = 0;
$F.s_play.call(s0,(191/*s_shovel_place*/),0.8,0.8);
} else { if ($t((($G.mouse_type >= 1000)))) {
if ($t((($G.mouse_type == 1001)))) {
$F.update_cards_call.call(s0);
$F.instance_create.call(s0,(s0.x + 22),(s0.y + 24),(21/*o_rocket*/));
$F.s_play.call(s0,(46/*s_missile*/),0.9,1.05);
$G.mouse_type = 0;
}
if ($t((($G.mouse_type == 1002)))) {
$F.update_cards_call.call(s0);
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1.05);
s0.a = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 33),(105/*explosion*/));
s0.a.sprite_index = (189/*s_pushing_fard*/);
s0.a.image_xscale = 1.33;
s0.a.image_yscale = 1.33;
s0.a.image_speed = $F.gn.call(s0,0.33);
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((((((($f.distance_to_object.call(s1,s0) < 45) && (s1.pushed == 0)) && (s1.teleporting <= 0)) && (!($t(s1.boss)))) && $t(s1.canbepushed)) && (s1.object_index != (89/*o_gurgle*/)))))) {
s1.pushed = $f.random_range.call(s1,0.75,1.1);
s1.pusheddir = 0;
}
}
$G.mouse_type = 0;
if ($t(((!($t($f.instance_exists.call(s0,(104/*o_reward*/)))))))) {
s0.bb = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 33),(68/*o_poop*/));
s0.bb.actualX = (s0.actualX + 22);
s0.bb.actualY = (s0.actualY + 33);
if ($t((s0.minecart))) {
s0.bb.minecart = true;
s0.bb.bottomRail = (s0.bottomRail + 33);
s0.bb.topRail = (s0.topRail + 33);
}
$f.instance_destroy.call(s0);
}
}
if ($t((($G.mouse_type == 1004)))) {
$F.place_baby.call(s0,22,40,$F.randomize_shoottype.call(s0,false),true,true);
s0.a = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(12/*s_baby_summon*/),0.9,1.05);
$F.update_cards_call.call(s0);
$G.mouse_type = 0;
$f.instance_destroy.call(s0);
}
if ($t((($G.mouse_type == 1006)))) {
$F.update_cards_call.call(s0);
s0.a = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 33),(105/*explosion*/));
s0.a.sprite_index = (190/*s_pink_fard*/);
s0.a.image_xscale = 1.66;
s0.a.image_yscale = 1.66;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((($f.distance_to_object.call(s1,s0) < 45) && (!($t(s1.immunedToGases))))))) {
s1.charmed = 1;
if ($t((s1.comingthrough))) { s1.comingthrough = false; }
s1.actualY = $f.floor.call(s1,(s1.y / 45));
s1.outOfTouch = 1;
}
}
$F.s_play.call(s0,$f.choose.call(s0,(41/*s_fart1*/),(42/*s_fart2*/),(43/*s_fart3*/),(44/*s_fart4*/)),0.9,1.05);
$F.s_play.call(s0,(132/*s_charmed*/),0.9,1.05);
$G.mouse_type = 0;
}
if ($t(((($G.mouse_type == 1007) && ($G.friendBalled != (-(1))))))) {
$F.update_cards_call.call(s0);
s0.bb = $F.instance_create.call(s0,(s0.actualX + 22),(s0.actualY + 39),$G.friendBalled);
s0.bb.charmed = 1;
s0.bb.sprite_index = $G.friendBalledSprite;
if ($t((($G.friendBalled == (99/*o_moms_hand*/))))) { s0.bb.bringsEnemies = true; }
if ($t((($G.friendBalled == (97/*o_whale*/))))) { $F.checkAchievement.call(s0,45,true,false); }
s0.a = $F.instance_create.call(s0,(s0.actualX + 22),(s0.actualY + 39),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(52/*s_teleportOut*/),0.9,1);
$G.friendBalled = (-(1));
$G.mouse_type = 0;
}
if ($t(((($G.mouse_type == 1008) && ($oi(16).draggedAway == 0))))) {
$F.update_cards_call.call(s0);
$F.s_play.call(s0,(53/*s_warp*/),1,1);
$oi(15).winalpha = 1;
$oi(16).draggedAway = 60;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((((s1.x < $B.room_width) && (!($t(s1.boss))))))) {
if ($t((((s1.object_index == (99/*o_moms_hand*/)) && (!($t(s1.bringsEnemies))))))) { s1.attacking = 181; }
s1.draggedAway = 60;
}
}
}
if ($t(((($G.mouse_type == 1009) && ($G.babyPacked != (-(1))))))) {
$F.update_cards_call.call(s0);
s0.bb = $F.place_baby.call(s0,22,40,$G.babyPacked,true,true);
s0.bb.hp = $G.babyPackedhp;
s0.bb.smartByBook = $G.babyPackedSmart;
s0.bb.strong = $G.babyPackedStrong;
s0.bb.excited = $G.babyPackedExcited;
s0.bb.extinguished = $G.babyPackedExtinguished;
s0.bb.shadowDefense = $G.babyPackedShadowShield;
s0.bb.shoottype = $G.babyPackedShootType;
s0.a = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 33),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(52/*s_teleportOut*/),0.9,1);
$G.babyPacked = (-(1));
$G.mouse_type = 0;
$f.instance_destroy.call(s0);
}
if ($t((($G.mouse_type == 1010)))) {
$F.update_cards_call.call(s0);
$F.instance_create.call(s0,(s0.actualX + 22),(s0.actualY + 38),(107/*flame_spawner*/));
$G.mouse_type = 0;
}
if ($t((($G.mouse_type == 1011)))) {
$F.update_cards_call.call(s0);
s0.fs = $F.instance_create.call(s0,(s0.actualX + 22),(s0.actualY + 22),(107/*flame_spawner*/));
s0.fs.mode = 1;
$G.mouse_type = 0;
}
if ($t((($G.mouse_type == 1013)))) {
$F.update_cards_call.call(s0);
$F.instance_fart_frozen.call(s0,2,(s0.x + 22),(s0.y + 20));
$G.mouse_type = 0;
}
if ($t(((($G.mouse_type == 1014) && (s0.memoryOfTheFallen != (-(1))))))) {
$F.update_cards_call.call(s0);
s0.bb = $F.place_baby.call(s0,22,40,s0.memoryOfTheFallen,true,true);
s0.a = $F.instance_create.call(s0,(s0.x + 22),(s0.y + 33),(105/*explosion*/));
s0.a.sprite_index = (185/*poof_hallowed_ground*/);
$F.s_play.call(s0,(14/*s_baby_smart*/),0.8,1);
$G.mouse_type = 0;
$f.instance_destroy.call(s0);
}
if ($t((($G.mouse_type >= 10000)))) {
$F.update_cards_call.call(s0);
s0.bb = $F.instance_create.call(s0,(s0.actualX + 22),(s0.actualY + 38),$F.get_enemy_from_type.call(s0,($G.mouse_type - 10000)));
s0.bb.charmed = 1;
if ($t((($G.mouse_type == 10016)))) { s0.bb.bringsEnemies = true; }
s0.a = $F.instance_create.call(s0,(s0.actualX + 22),(s0.actualY + 39),(105/*explosion*/));
s0.a.sprite_index = (184/*poof_baby*/);
$F.s_play.call(s0,(52/*s_teleportOut*/),0.9,1);
$G.mouse_type = 0;
}
} else { if ($t((($G.mouse_type <= (-(1)))))) {
$G.mouse_type = 0;
$F.s_play.call(s0,(177/*s_pill_place*/),0.8,0.8);
} } } }
}
});
$EV("o_spot","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_spot","Step_0");
if ($t((($t(s0.minecart) && ($G.mouse_type == 0))))) {
$F.scr_minecart_control.call(s0);
} else {
s0.x = s0.actualX;
s0.y = s0.actualY;
}
}
});
$EV("o_spot_grid","Create","0",function(){ const s0 = this;
{
s0.image_alpha = 0;
s0.mouse_enter = false;
s0.minecart = false;
s0.actualX = s0.x;
s0.actualY = s0.y;
s0.touchedByMouse = false;
s0.topRail = 0;
s0.bottomRail = $B.room_height;
s0.image_speed = 0;
s0.image_index = 0;
s0.hp = 0;
s0.memoryOfTheFallen = (-(1));
s0.highlight = false;
}
});
$EV("o_spot_grid","Draw","0",function(){ const s0 = this;
{
if ($t((($G.challengeType == 6)))) {
if ($t((($t(s0.highlight) || $t(s0.mouse_enter))))) { $F.place_baby_ShapeShifter.call(s0,1); }
} else {
$f.draw_self.call(s0);
}
}
});
$EV("o_spot_grid","Step","0",function(){ const s0 = this;
{
if ($t((((!($t($G.is_mobile_val))) || $t((($t($G.is_mobile_val) && ($G.mouse_type != 0)))))))) {
if ($t((($t((($t(s0.mouse_enter) || $t(s0.highlight)))) && (s0.image_alpha < 1))))) { s0.image_alpha += 0.1; }
}
if ($t((($t((((!($t(s0.mouse_enter))) && (!($t(s0.highlight)))))) && (s0.image_alpha > 0))))) { s0.image_alpha -= 0.1; }
}
});
$EV("o_squirt","Alarm","0",function(){ const s0 = this;
{
if ($t((((((s0.sprite_index == (229/*o_squirt_idle*/)) && ($f.random.call(s0,20) < 10)) && ($f.instance_number.call(s0,(67/*o_tile*/)) < 5)) && (s0.x > $B.room_width))))) {
var yRaw = $f.floor.call(s0,(s0.y / 45));
if ($t(((!($t($f.place_meeting.call(s0,($B.room_width + 12),(((yRaw * 45)) + 33),(67/*o_tile*/)))))))) {
if ($t(((($f.irandom.call(s0,66) < 2) && ($G.level > 4))))) {
s0.fr = $F.instance_create.call(s0,($B.room_width + 12),(((yRaw * 45)) + 33),(70/*o_iceberg*/));
s0.fr.trappedbaby = (-(1));
s0.fr.sprite_index = (307/*s_safe*/);
} else {
$F.instance_create.call(s0,($B.room_width + 12),(((yRaw * 45)) + 33),(68/*o_poop*/));
}
}
}
}
});
$EV("o_squirt","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_squirt","Create_0");
s0.attacking = false;
s0.squirttimer = 0;
s0.target = (-(4));
s0.headsound = 0;
s0.maxhp = 320;
s0.hp = 320;
s0.hpbaroffset = 58;
s0.speedmod = $f.random_range.call(s0,0.175,0.25);
s0.scale = 1.15;
s0.shadowscale = 1.15;
s0.greed = 3;
s0.drawLayer = (230/*o_squirt_layer*/);
s0.explodedsprite = (231/*squirt_exploded*/);
s0.comingthroughlastframe = 3.5;
s0.damage = 30;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.bloodexplosiontype = (163/*blood_explosion_poop*/);
s0.bloodtype = (180/*s_blood_poop*/);
s0.enemyDeathSound = (43/*s_fart3*/);
(s0.alarm ??= [])[0] = 1;
}
});
$EV("o_squirt","Destroy","0",function(){ const s0 = this;
{
$inh(s0,"o_squirt","Destroy_0");
if ($t((((((s0.sprite_index == (229/*o_squirt_idle*/)) && (!($t(s0.killedbyexplosion)))) && (!($t(s0.dontSplit)))) && (!($t(s0.ifoundclones))))))) {
var yRaw = $f.floor.call(s0,(s0.y / 45));
for (s0.i = 90; (s0.i < 280); s0.i += 180) {
s0.fl = $F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(92/*o_squirt*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = s0.i;
s0.fl.sprite_index = (233/*o_dip_ingame*/);
s0.fl.greed = 0;
s0.fl.damage = 10;
if ($t((($t($F.check_item.call(s0,0,11)) && (s0.charmed == (-(1))))))) {
s0.fl.charmed = 1;
s0.fl.immunedToGases = true;
} else {
s0.fl.charmed = s0.charmed;
if ($t(((s0.charmed == (-(1)))))) {
s0.fl.ifoundpills = s0.ifoundpills;
s0.fl.ifoundhearts = s0.ifoundhearts;
s0.fl.ifoundmoney = s0.ifoundmoney;
s0.fl.ifoundspeed = s0.ifoundspeed;
}
}
s0.fl.maxhp = 60;
s0.fl.hp = 60;
s0.fl.hpbaroffset = 45;
s0.fl.enemyDeathSound = $f.choose.call(s0,(5/*s_baby_death_1*/),(6/*s_baby_death_2*/),(7/*s_baby_death_3*/));
}
}
}
});
$EV("o_squirt","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_squirt","Draw_0");
}
});
$EV("o_squirt","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_squirt","Step_0");
$F.check_pushed.call(s0,((s0.image_index >= 3.5) && (s0.image_index < 10)));
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
(s0.squirttimer++);
if ($t((((s0.squirttimer > 180) && (s0.sprite_index == (229/*o_squirt_idle*/)))))) {
s0.attacking = true;
s0.squirttimer = 0;
}
if ($t((((s0.squirttimer > 30) && (s0.sprite_index != (229/*o_squirt_idle*/)))))) {
s0.attacking = true;
s0.squirttimer = 0;
}
if ($t((((s0.image_index >= 3.5) && (s0.image_index < 10))))) { s0.image_index = 0; }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
s0.hspeed += ((((0 - s0.hspeed)) * 0.2));
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.headsound == 0)))) {
if ($t(((s0.image_index >= 11)))) {
if ($t(((s0.sprite_index == (229/*o_squirt_idle*/))))) { $F.s_play.call(s0,$f.choose.call(s0,(133/*s_squirt1*/),(134/*s_squirt2*/)),0.95,1.1); }
s0.headsound = 1;
}
s0.image_speed = $F.sped.call(s0,0.15,false);
s0.hspeed = ($F.sped.call(s0,s0.speedmod,true) * (-(s0.charmed)));
} else {
s0.image_speed = $F.sped.call(s0,s0.speedmod,true);
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod * 10),true))) * (-(s0.charmed)));
if ($t(((s0.image_index >= 13.5)))) { s0.image_index = 11; }
s0.squirttimer += $F.gn.call(s0,1);
if ($t((($t((((s0.squirttimer > 33) && (s0.sprite_index == (229/*o_squirt_idle*/))))) || $t((((s0.squirttimer > 11) && (s0.sprite_index != (229/*o_squirt_idle*/))))))))) {
s0.attacking = false;
s0.squirttimer = $f.irandom_range.call(s0,(-(25)),25);
s0.headsound = 0;
} else { if ($t((($f.irandom.call(s0,4) == 1)))) {
s0.pp = $F.instance_create.call(s0,s0.x,(s0.y + $f.random_range.call(s0,(-(8)),(-(6)))),(111/*blood*/));
if ($t(((s0.frozen > 0.66)))) { s0.pp.sprite_index = (173/*s_blood_frozen*/); } else { if ($t((((s0.charmed == 1) && (!($t(s0.immunedToGases))))))) { s0.pp.sprite_index = (181/*s_blood_charmed*/); } else { s0.pp.sprite_index = s0.bloodtype; } }
} }
if ($t(((s0.sprite_index == (229/*o_squirt_idle*/))))) { s0.target = $F.instance_target_forenemy.call(s0,(s0.x + ((10 * (-(s0.charmed))))),(s0.y - 5),(s0.x - ((20 * (-(s0.charmed))))),(s0.y + 5),true,true); } else { s0.target = $F.instance_target_forenemy.call(s0,(s0.x + ((4 * (-(s0.charmed))))),(s0.y - 5),(s0.x - ((8 * (-(s0.charmed))))),(s0.y + 5),false,true); }
if ($t((((s0.target != (-(4))) && (s0.teleporting <= 0))))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/));
if ($t(((s1.type == 23)))) {
for (const s2 of $with(s1, (s0))) { $F.hit_enemy.call(s2,(s2.damage * 3),(4/*s_baby_hit*/),"hitFace"); }
}
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) {
if ($t((((s0.charmed == 1) || (s0.sprite_index != (229/*o_squirt_idle*/)))))) {
$F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/));
} else {
$F.hit_tile.call(s1,0,(4/*s_baby_hit*/));
$F.push_forward.call(s1,(-(45)),false,true);
}
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) {
if ($t((s1.canbepushed))) {
s1.pushed = 0.33;
if ($t(((s1.charmed == (-(1)))))) { s1.pusheddir = 0; } else { s1.pusheddir = 180; }
}
if ($t((((s0.sprite_index == (234/*dip_blizzard*/)) && (!($t(s1.immunedToFrozen))))))) { s1.frozen = 6; }
$F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace");
}
}
s0.target = (-(1));
s0.pushed = 0.5;
if ($t(((s0.charmed == (-(1)))))) { s0.pusheddir = 0; } else { s0.pusheddir = 180; }
if ($t(((s0.sprite_index == (229/*o_squirt_idle*/))))) { $F.s_play.call(s0,(115/*s_fly_impact*/),0.85,1.1); } else { $F.s_play.call(s0,(4/*s_baby_hit*/),0.85,1.1); }
s0.attacking = false;
s0.squirttimer = $f.irandom_range.call(s0,(-(25)),10);
s0.headsound = 0;
}
}
}
}
if ($t(((s0.sprite_index != (229/*o_squirt_idle*/))))) {
s0.drawLayer = (236/*o_dip_layer*/);
s0.explodedsprite = (237/*dip_exploded*/);
}
}
});
$EV("o_stoner","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_stoner","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.stomptimer = 0;
s0.maxhp = 1000;
s0.hp = 1000;
if ($t((($G.challengeType == 5)))) {
s0.maxhp = 800;
s0.hp = 800;
}
s0.hpbaroffset = 58;
s0.speedmod = $f.random_range.call(s0,0.15,0.3);
s0.scale = 1.15;
s0.shadowscale = 1.15;
s0.immunedToWebs = true;
s0.immunedToFrozen = true;
s0.immunedToGases = true;
s0.canBeChampion = false;
s0.canbepushed = false;
s0.farding = 0;
s0.toughtopush = true;
s0.toughtokill = true;
s0.greed = 9;
s0.damage = 15;
s0.drawLayer = (222/*o_fatty_layer*/);
s0.explodedsprite = (224/*fatty_exploded*/);
s0.comingthroughlastframe = 11.5;
s0.enemyDeathSound = (30/*s_boom*/);
s0.bloodexplosiontype = (187/*s_explosion_gray*/);
s0.bloodtype = (-(1));
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_stoner","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_stoner","Step_0");
$F.check_pushed.call(s0,true);
if ($t((((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.farding == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.image_index >= 11.5)))) { s0.image_index = 0; }
if ($t((($t((((s0.image_index >= 7) && (s0.image_index <= 9)))) || (s0.image_index < 1.5))))) {
s0.hspeed = ((-($F.sped.call(s0,(s0.speedmod / 5),true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 4),true);
if ($t((((s0.stomptimer == 1) && (s0.x < (($B.room_width + 16))))))) {
$F.s_play.call(s0,(91/*s_arc_bouncehard*/),0.6,0.9);
s0.stomptimer = 0;
}
} else {
s0.hspeed = ((-($F.sped.call(s0,s0.speedmod,true))) * (-(s0.charmed)));
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
s0.stomptimer = 1;
}
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t((((s0.image_index < 12) || (s0.image_index > 15.5))))) { s0.image_index = 12; }
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 14)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) { $F.hit_baby.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/))); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/))); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,$f.choose.call(s1,(123/*s_punch1*/),(124/*s_punch2*/)),"hitFace"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((20 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t(((((((($f.irandom.call(s0,120) == 1) && (s0.farding == 0)) && (s0.x > 360)) && (s0.x < (($B.room_width + 16)))) && (s0.image_index >= 2.5)) && (s0.image_index < 4))))) {
s0.image_index = 0;
$F.s_play.call(s0,(135/*s_stoner_charge*/),1,1.2);
s0.farding = 1;
}
if ($t(((s0.farding > 0)))) {
if ($t(((s0.image_index < 16)))) { s0.image_index = 16; }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 1.5),false);
s0.hspeed = 0;
if ($t((((s0.image_index >= 23) && (s0.farding == 1))))) {
$F.s_play.call(s0,$f.choose.call(s0,(136/*s_stoner_scream1*/),(137/*s_stoner_scream2*/)),0.8,1);
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t((($f.distance_to_object.call(s1,s0) < 90)))) {
if ($t((((((!($t(s1.toughtopush))) && (s1.pushed == 0)) && $t(s1.canbepushed)) && (s1.teleporting <= 0))))) {
if ($t((((s0.charmed == (-(1))) || $t((((s0.charmed == 1) && (s1.x > ((s0.x + 5)))))))))) {
if ($t(((s1.y < ((s0.y - 5)))))) {
s1.pusheddir = 270;
s1.pushed = 1;
}
if ($t(((s1.y > ((s0.y + 5)))))) {
s1.pusheddir = 90;
s1.pushed = 1;
}
}
}
}
}
s0.farding = 2;
}
if ($t(((s0.image_index >= 31.5)))) {
s0.image_index = 4;
s0.farding = 0;
}
}
if ($t(((s0.hp > ((s0.maxhp / 2)))))) { s0.sprite_index = (271/*stoner*/); } else { s0.sprite_index = (272/*stoner_damaged*/); }
if ($t((((s0.target != (-(4))) && (!($t(s0.farding))))))) {
s0.attacking = true;
} else {
s0.attacking = false;
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((20 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_tear","Collision","o_entity",function(){ const s0 = this;
{
if ($t((((((($t(s0.dead) || (!($t($X.other.hp)))) || (!($t($X.other.canbeseen)))) || $t((($t(s0.friendly) && $t($X.other.charmed))))) || $t((((!($t(s0.friendly))) && ($X.other.charmed == (-(1))))))) || $t((($t($X.other.fliesabovebabies) && $t(s0.canhitflyingfuckers)))))))) { return; }
if ($t((((s0.justbouncedfrom == $X.other.id) || $t($f.array_contains.call(s0,s0.hitlist,$X.other.id)))))) { return; }
var sound = s0.hitsound;
var damage = s0.dmg;
if ($t((((s0.sharp > 1) && (!($t(s0.boomerang))))))) { sound = (96/*s_tear_specter_hit*/); }
if ($t((($t($F.instance_is.call(s0,$X.other,(93/*o_stoner*/))) || $t($F.instance_is.call(s0,$X.other,(96/*o_hardy*/))))))) { sound = $f.choose.call(s0,(138/*s_stoner_hit1*/),(139/*s_stoner_hit2*/),(140/*s_stoner_hit3*/)); }
if ($t((($t((((s0.sprite_index == (145/*tear_egg*/)) || (s0.sprite_index == (146/*tear_egg_strong*/))))) && (!($t(s0.fiery))))))) {
var yRaw = $f.floor.call(s0,(s0.y / 45));
for (var i = 90; (i < 360); i += 180) {
for (const s1 of $with(s0, ($F.instance_create.call(s0,s0.x,(((yRaw * 45)) + 40),(83/*o_fly*/))))) {
if ($t((((s1.y < 90) || (s1.y > 270))))) {
$f.instance_destroy.call(s1,s1.id,0);
} else {
s1.pushed = true;
s1.cantBeDouble = true;
s1.sprite_index = (213/*o_fly_idle*/);
s1.charmed = true;
s1.pusheddir = i;
}
}
}
}
if ($t((s0.fiery))) {
damage *= ((2 + ((s0.blueFire > 0))));
for (const s1 of $with(s0, ($X.other))) { $F.ignite.call(s1,damage); }
if ($t(($X.other.immunedToFire))) { damage = 0; }
}
s0.dead = true;
for (let $r1 = 0, $r1n = (1); $r1 < $r1n; $r1++) {
if ($t((($X.other.faceArmor > 0)))) {
for (const s1 of $with(s0, ($X.other))) { $F.hit_enemy.call(s1,damage,sound,"hitFace"); }
break;
}
if ($t((($t(s0.frozen) && (!($t($X.other.immunedToFrozen))))))) {
var f = 6;
if ($t(((s0.sprite_index == (138/*tear_frozen_strong*/))))) { f = 8; }
$F.freeze_enemy.call(s0,$X.other,f);
}
if ($t(((s0.sprite_index == (159/*tear_tornado*/))))) {
if ($t((((($t($X.other.canbepushed) && (!($t($X.other.pushed)))) && (!($t($X.other.teleporting)))) && ($X.other.x < 618))))) {
$F.push_enemy.call(s0,$X.other,$f.random_range.call(s0,0.425,0.66),(90 - ((90 * s0.inScale))));
for (const s1 of $with(s0, ($X.other))) {
if ($t((($t($F.instance_is.call(s1,s1,(91/*o_mulliboom*/))) && (!($t(s1.defused))))))) {
$F.s_play.call(s1,$f.choose.call(s1,(55/*s_crisp1*/),(56/*s_crisp2*/),(57/*s_crisp3*/)),0.8,1.1);
s1.defused = true;
$F.checkAchievement.call(s1,31,true,false);
} else { if ($t((($t($F.instance_is.call(s1,s1,(3/*o_william*/))) && (s1.sprite_index == (291/*o_william_idle*/)))))) {
$F.s_play.call(s1,(237/*s_william_crisp*/),0.9,1.1);
s1.sprite_index = (339/*o_william_defused*/);
} }
}
}
}
}
s0.dead = false;
for (const s1 of $with(s0, ($X.other))) { $F.hit_enemy.call(s1,damage,sound,"hitFace"); }
$f.array_push.call(s0,s0.hitlist,$X.other.id);
if ($t((s0.sharp))) {
if ($t((s0.boomerang))) {

} else {
(s0.sharp--);
}
if ($t(((!($t(s0.sharp)))))) { s0.dead = true; }
}
s0.justbouncedfrom = s0.id;
$X.other.penetratedBy = s0.id;
}
});
$EV("o_tear","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_tear","Create_0");
s0.dead = false;
s0.shadowscale = 0;
s0.dmg = 20;
s0.strong = false;
s0.actualdirection = 0;
s0.anglepower = 6;
s0.frozen = false;
s0.frozenPower = 60;
s0.fiery = false;
s0.blueFire = false;
s0.affectedByCandle = (-(1));
s0.psychic = false;
s0.brainwormed = false;
s0.negative = false;
s0.orbiting = false;
s0.sharp = 1;
s0.justbouncedfrom = (-(1));
s0.boomerang = 0;
s0.boomerangOrigin = (-(1));
s0.canhitflyingfuckers = false;
s0.dependsondirection = false;
s0.hitsound = (79/*s_tear_splash*/);
s0.friendly = true;
s0.inScale = 1;
s0.creator = (-(4));
s0.lifespan = (-(1));
s0.age = 0;
s0.hitlist = [];
}
});
$EV("o_tear","Destroy","0",function(){ const s0 = this;
{
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t(((s1.myBoomerang == s0.id)))) {
s1.myBoomerang = (-(4));
$F.update_shootspeed.call(s1);
}
}
}
});
$EV("o_tear","Draw","0",function(){ const s0 = this;
{
$f.draw_sprite_ext.call(s0,(62/*shadow*/),0,s0.x,(s0.y + 16),s0.shadowscale,s0.shadowscale,0,(16777215),0.33);
var fImage = (143/*tear_fiery*/);
if ($t((s0.blueFire))) { fImage = (144/*tear_fiery_strong*/); }
if ($t((s0.fiery))) {
var fSize = 0.66;
if ($t(((((((s0.sprite_index == (134/*tear_strong*/)) || (s0.sprite_index == (136/*tear_red_strong*/))) || (s0.sprite_index == (138/*tear_frozen_strong*/))) || (s0.sprite_index == (140/*tear_steven_strong*/))) || (s0.sprite_index == (142/*tear_sharp_strong*/)))))) { fSize = 0.88; }
if ($t((s0.negative))) {
$f.draw_sprite_ext.call(s0,fImage,$oi(15).image_index,s0.x,s0.y,(s0.image_xscale * fSize),(s0.image_yscale * fSize),s0.image_angle,(0),s0.image_alpha);
$F.d3d_set_fog.call(s0,true,(16777215),0,0);
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,1);
$F.d3d_set_fog.call(s0,false,(16777215),0,0);
} else {
$f.draw_sprite_ext.call(s0,fImage,$oi(15).image_index,s0.x,s0.y,(s0.image_xscale * fSize),(s0.image_yscale * fSize),s0.image_angle,s0.image_blend,s0.image_alpha);
var specColor = s0.image_blend;
if ($t((s0.blueFire))) { specColor = $f.make_colour_rgb.call(s0,163,239,255); } else { specColor = $f.make_colour_rgb.call(s0,255,174,18); }
if ($t((((s0.sprite_index == (139/*tear_steven*/)) || (s0.sprite_index == (140/*tear_steven_strong*/)))))) { $f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,specColor,s0.image_alpha); } else { $f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,(0),1); }
}
} else {
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.image_alpha);
if ($t((($t(s0.negative) && $t($G.GFX))))) {
$f.shader_set.call(s0,(1/*shNega*/));
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,s0.y,s0.image_xscale,s0.image_yscale,s0.image_angle,s0.image_blend,s0.image_alpha);
$f.shader_reset.call(s0);
}
}
}
});
$EV("o_tear","Step","0",function(){ const s0 = this;
{
s0.depth = (($B.room_height - s0.y) - 45);
if ($t(((!($t(s0.orbiting)))))) {
if ($t(((((s0.x > (($B.room_width + s0.sprite_width))) && (s0.boomerang == 0)) && $t(s0.friendly))))) { $f.instance_destroy.call(s0); }
if ($t(((((s0.y < 33) || (s0.y > (($B.room_height - 33)))) || (s0.x < 66))))) { s0.dead = true; }
}
if ($t((($t(s0.dependsondirection) && (!($t(s0.dead))))))) { s0.image_angle = s0.direction; }
s0.inst = $F.instance_target.call(s0,s0.x,s0.y,s0.x,(s0.y - 50),(s0.x + ((80 * s0.inScale))),(s0.y + 50),(81/*o_enemy*/),1,1,false,s0.justbouncedfrom);
s0.insttile = $F.instance_target.call(s0,s0.x,s0.y,s0.x,(s0.y - 50),(s0.x + ((80 * s0.inScale))),(s0.y + 50),(67/*o_tile*/),1,1,false,s0.justbouncedfrom);
var nothingonmyline = $F.check_for_enemy_line.call(s0,s0.x,s0.y,s0.x,s0.y,(s0.x + $f.lengthdir_x.call(s0,500,s0.direction)),(s0.y + $f.lengthdir_y.call(s0,500,s0.direction)),1,false,s0.id);
if ($t(((!($t(s0.dead)))))) {
if ($t((s0.orbiting))) {
if ($t(($f.instance_exists.call(s0,s0.creator)))) {
s0.x -= s0.hspeed;
s0.y -= s0.vspeed;
var m = $f.min.call(s0,1,(s0.age / 30));
s0.x = $f.lerp.call(s0,s0.x,(s0.creator.x + $f.lengthdir_x.call(s0,(22 + ((s0.orbiting * 7))),s0.direction)),(m * $F.gn.call(s0,0.133)));
s0.y = $f.lerp.call(s0,s0.y,(((s0.creator.y - 25)) + $f.lengthdir_y.call(s0,(18 + ((s0.orbiting * 6))),s0.direction)),(m * $F.gn.call(s0,0.133)));
s0.direction += $F.gn.call(s0,(s0.speed * m));
s0.actualdirection = s0.direction;
if ($t((s0.dependsondirection))) { s0.image_angle = (s0.direction + (($f.sign.call(s0,s0.speed) * 55))); }
} else {
s0.dead = 1;
}
} else { if ($t(((((((s0.inst != (-(4))) && $t(s0.psychic)) && $t(s0.friendly)) && (s0.boomerang == 0)) && (!($t(s0.brainwormed))))))) {
s0.direction = $F.angle_rotate.call(s0,s0.direction,$f.point_direction.call(s0,s0.x,s0.y,s0.inst.x,(s0.inst.y - 20)),$F.gn.call(s0,(s0.anglepower / 3)));
s0.actualdirection = s0.direction;
s0.speed += (((($F.gn.call(s0,1.33) - s0.speed)) * 0.05));
} else { if ($t(((((($t((((s0.insttile != (-(4))) && (nothingonmyline == (-(4)))))) && $t(s0.psychic)) && $t(s0.friendly)) && (s0.boomerang == 0)) && (!($t(s0.brainwormed))))))) {
s0.direction = $F.angle_rotate.call(s0,s0.direction,$f.point_direction.call(s0,s0.x,s0.y,s0.insttile.x,(s0.insttile.y - 10)),$F.gn.call(s0,(s0.anglepower / 3)));
s0.actualdirection = s0.direction;
s0.speed += (((($F.gn.call(s0,1.33) - s0.speed)) * 0.05));
} else { if ($t((((s0.boomerang > 0) && $t($f.instance_exists.call(s0,s0.boomerangOrigin)))))) {
if ($t((((s0.boomerang == 2) && (s0.sharp > 0))))) {
s0.direction = $F.angle_rotate.call(s0,s0.direction,s0.actualdirection,$F.gn.call(s0,s0.anglepower));
s0.speed += (((($F.gn.call(s0,5) - s0.speed)) * 0.066));
} else { if ($t((((s0.boomerang == 2) && (s0.sharp == 0))))) {
s0.speed += (((((-(1)) - s0.speed)) * 0.1));
if ($t(((s0.speed <= 0)))) {
s0.boomerang = 1;
s0.sharp = 3;
s0.justbouncedfrom = (-(1));
s0.direction = (90 + ((90 * s0.inScale)));
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((s1.penetratedBy == s0.id)))) { s1.penetratedBy = (-(1)); }
}
for (const s1 of $with(s0, ((67/*o_tile*/)))) {
if ($t(((s1.penetratedBy == s0.id)))) { s1.penetratedBy = (-(1)); }
}
}
} else {
s0.direction = $F.angle_rotate.call(s0,s0.direction,$f.point_direction.call(s0,s0.x,s0.y,s0.boomerangOrigin.x,(s0.boomerangOrigin.y - 20)),$F.gn.call(s0,30));
s0.speed += (((($F.gn.call(s0,5) - s0.speed)) * 0.066));
} }
} else {
s0.direction = $F.angle_rotate.call(s0,s0.direction,s0.actualdirection,$F.gn.call(s0,s0.anglepower));
s0.speed += (((($F.gn.call(s0,4) - s0.speed)) * 0.05));
} } } }
}
if ($t((((s0.boomerang == 2) && (!($t(nothingonmyline))))))) {
if ($t((s0.sharp))) { s0.hitlist = []; }
s0.sharp = 0;
}
if ($t(((s0.boomerang > 0)))) {
if ($t(((!($t($f.instance_exists.call(s0,s0.boomerangOrigin))))))) {
s0.dead = true;
} else { if ($t((((s0.boomerang == 1) && ($f.distance_to_object.call(s0,s0.boomerangOrigin) < 3))))) {
$F.s_play.call(s0,(105/*s_tear_boomerang_back*/),1,1.2);
for (const s1 of $with(s0, (s0.boomerangOrigin))) {
s1.boop = 2;
$F.update_shootspeed.call(s1);
}
$f.instance_destroy.call(s0);
} }
}
if ($t((($t(s0.brainwormed) && (nothingonmyline == (-(4))))))) {
if ($t(($F.check_for_enemy_line.call(s0,s0.x,s0.y,(s0.x - 3),s0.y,(s0.x + 3),45,1,false,s0.id)))) {
$F.s_play.call(s0,(107/*s_tear_brainwormed*/),0.8,1);
s0.direction = 90;
s0.actualdirection = 90;
s0.brainwormed = false;
} else { if ($t(($F.check_for_enemy_line.call(s0,s0.x,s0.y,(s0.x - 3),s0.y,(s0.x + 3),($B.room_height - 45),1,false,s0.id)))) {
$F.s_play.call(s0,(107/*s_tear_brainwormed*/),0.8,1);
s0.direction = 270;
s0.actualdirection = 270;
s0.brainwormed = false;
} }
}
if ($t((s0.lifespan))) {
s0.lifespan -= $F.gn.call(s0,1);
if ($t(((!($t(s0.lifespan)))))) { s0.dead = true; }
}
s0.age += $F.gn.call(s0,1);
}
});
$EV("o_teleport","Create","0",function(){ const s0 = this;
{
s0.image_speed = 0;
s0.blMode = 0;
s0.teleporting = 0;
}
});
$EV("o_teleport","Step","0",function(){ const s0 = this;
{
if ($t(((s0.blMode == 0)))) {
s0.image_alpha += ((((0.8 - s0.image_alpha)) * $F.gn.call(s0,0.1)));
if ($t(((s0.image_alpha < 0.81)))) { s0.blMode = 1; }
}
if ($t(((s0.blMode == 1)))) {
s0.image_alpha += ((((1 - s0.image_alpha)) * $F.gn.call(s0,0.1)));
if ($t(((s0.image_alpha > 0.99)))) { s0.blMode = 0; }
}
if ($t(((s0.teleporting > 0)))) { s0.teleporting -= $F.gn.call(s0,1); }
}
});
$EV("o_tile","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_tile","Create_0");
s0.maxhp = 100;
s0.hp = 100;
s0.hittimer = 2;
s0.dead = false;
s0.alpha = 3;
s0.penetratedBy = (-(1));
s0.minecart = false;
s0.actualX = s0.x;
s0.actualY = s0.y;
s0.touchedByMouse = false;
s0.topRail = 0;
s0.bottomRail = $B.room_height;
s0.fallY = 0;
s0.fallSound = true;
s0.hittedByChubber = (-(1));
s0.dropHearts = false;
s0.superPoopyImpRitual = false;
s0.dontLeaveSpot = false;
}
});
$EV("o_tile","Destroy","0",function(){ const s0 = this;
{
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((s1.target == s0.id)))) { s1.target = (-(4)); }
}
for (const s1 of $with(s0, ((23/*o_baby*/)))) {
if ($t(((s1.target == s0.id)))) { s1.target = (-(4)); }
}
for (const s1 of $with(s0, ((103/*o_middle_horn*/)))) {
if ($t(((s1.myTileToPush == s0.id)))) { s1.myTileToPush = (-(4)); }
}
}
});
$EV("o_tile","Draw","0",function(){ const s0 = this;
{
if ($t(((s0.fallY < 0)))) { s0.fallY += 40; }
if ($t((((s0.fallY == 0) && (!($t(s0.fallSound))))))) {
s0.fallSound = true;
$F.s_play.call(s0,$f.choose.call(s0,(161/*s_prop_fall1*/),(162/*s_prop_fall2*/)),0.9,1.1);
s0.hittimer = 2;
}
if ($t(((($t((((s0.object_index == (69/*o_sorbet*/)) || (s0.object_index == (70/*o_iceberg*/))))) && (!($t(s0.dead)))) && ($G.challengeType != 3))))) {
if ($t((((s0.trappedbabyspriteindex != (-(1))) && (s0.trappedbabyimageindex != (-(1))))))) {
$f.draw_sprite_ext.call(s0,s0.trappedbabyspriteindex,s0.trappedbabyimageindex,(s0.x - 1),((s0.y + 2) + s0.fallY),(s0.trappedbabyxscale - (((s0.hittimer * 0.066) * s0.trappedbabyxscale))),(1 + ((s0.hittimer * 0.066))),s0.image_angle,s0.image_blend,1);
if ($t(((s0.trappedbabystage != (-(1)))))) { $f.draw_sprite_ext.call(s0,(93/*baby_toothNnail_Stages*/),s0.trappedbabystage,(s0.x - 1),((s0.y + 2) + s0.fallY),(s0.trappedbabyxscale - (((s0.hittimer * 0.066) * s0.trappedbabyxscale))),(1 + ((s0.hittimer * 0.066))),s0.image_angle,s0.image_blend,1); }
} else { if ($t(((s0.trappedbaby != (-(1)))))) {
if ($t((($t((((s0.trappedbaby == 27) || (s0.trappedbaby == 28)))) && (s0.trappedbabystrong == 2))))) { $f.draw_sprite_ext.call(s0,(68/*s_baby_alt_blue*/),((((s0.trappedbaby * 3)) - 5) - 75),(s0.x - 1),((s0.y + 2) + s0.fallY),(s0.trappedbabyxscale - (((s0.hittimer * 0.066) * s0.trappedbabyxscale))),(1 + ((s0.hittimer * 0.066))),s0.image_angle,s0.image_blend,1); } else { $f.draw_sprite_ext.call(s0,(66/*s_baby_alt*/),(((s0.trappedbaby * 3)) - 5),(s0.x - 1),((s0.y + 2) + s0.fallY),(s0.trappedbabyxscale - (((s0.hittimer * 0.066) * s0.trappedbabyxscale))),(1 + ((s0.hittimer * 0.066))),s0.image_angle,s0.image_blend,1); }
} else {
$f.draw_sprite_ext.call(s0,(205/*o_gaper_ingame*/),3,(s0.x - 1),((s0.y + 3) + s0.fallY),(1 - ((s0.hittimer * 0.066))),(s0.trappedbabyxscale + (((s0.hittimer * 0.066) * s0.trappedbabyxscale))),s0.image_angle,s0.image_blend,1);
} }
}
$f.draw_sprite_ext.call(s0,s0.sprite_index,s0.image_index,s0.x,(s0.y + s0.fallY),(s0.image_xscale - (((s0.hittimer * 0.2) * s0.image_xscale))),(s0.image_yscale + ((s0.hittimer * 0.2))),s0.image_angle,s0.image_blend,(s0.image_alpha * s0.alpha));
}
});
$EV("o_tile","Mouse","4",function(){ const s0 = this;
{
if ($t(((($G.mouse_type == 1012) && (s0.hp > 0))))) {
if ($t(((s0.object_index == (69/*o_sorbet*/))))) { $F.s_play.call(s0,$f.choose.call(s0,(47/*s_sorbethit1*/),(48/*s_sorbethit2*/)),0.8,1.1); }
if ($t(((s0.object_index == (70/*o_iceberg*/))))) {
if ($t(((s0.sprite_index == (306/*s_iceberg*/))))) { $F.s_play.call(s0,$f.choose.call(s0,(138/*s_stoner_hit1*/),(139/*s_stoner_hit2*/),(140/*s_stoner_hit3*/)),0.8,1.1); }
if ($t(((s0.sprite_index == (307/*s_safe*/))))) { $F.s_play.call(s0,$f.choose.call(s0,(73/*s_metal_hit1*/),(74/*s_metal_hit2*/),(75/*s_metal_hit3*/)),0.8,1.1); }
}
if ($t((((s0.hp <= 50) && $t($F.check_item.call(s0,0,0)))))) { s0.dropHearts = true; }
$F.hit_tile.call(s0,50,(69/*s_NotchedAxe_dig*/));
$G.noActives = false;
for (const s1 of $with(s0, ((18/*o_card*/)))) {
if ($t((((s1.type == $G.mouse_type) && (s1.card_slot == $G.lastclickedcard))))) {
s1.charge -= 30;
if ($t(((s1.charge < 30)))) {
$F.s_play.call(s1,(70/*s_NotchedAxe_broken*/),0.9,0.9);
$G.mouse_type = 0;
s1.charge = 0;
}
}
}
}
}
});
$EV("o_tile","Mouse","5",function(){ const s0 = this;
{
return;
}
});
$EV("o_tile","Mouse","54",function(){ const s0 = this;
{
if ($t((s0.touchedByMouse))) {
var rail = $f.instance_nearest.call(s0,(s0.x - 22),(s0.y - 33),(72/*o_rail*/));
if ($t(((rail != (-(4)))))) {
s0.actualX = (rail.x + 22);
s0.actualY = (rail.y + 33);
}
$F.s_play.call(s0,(50/*s_minecart2*/),0.8,1);
s0.touchedByMouse = false;
}
}
});
$EV("o_tile","Mouse","56",function(){ const s0 = this;
{
if ($t((s0.touchedByMouse))) {
var rail = $f.instance_nearest.call(s0,(s0.x - 22),(s0.y - 33),(72/*o_rail*/));
if ($t(((rail != (-(4)))))) {
s0.actualX = (rail.x + 22);
s0.actualY = (rail.y + 33);
}
$F.s_play.call(s0,(50/*s_minecart2*/),0.8,1);
s0.touchedByMouse = false;
}
}
});
$EV("o_tile","Step","0",function(){ const s0 = this;
{
s0.depth = ((($B.room_height - s0.y)) + 30);
if ($t(((s0.hittimer > 0)))) { s0.hittimer -= $F.gn.call(s0,0.2); } else { s0.hittimer = 0; }
if ($t((((s0.hp <= 0) && (!($t(s0.dead))))))) {
s0.dead = true;
for (const s1 of $with(s0, ((81/*o_enemy*/)))) {
if ($t(((s1.target == s0.id)))) { s1.target = (-(4)); }
}
for (const s1 of $with(s0, ((103/*o_middle_horn*/)))) {
if ($t(((s1.myTileToPush == s0.id)))) { s1.myTileToPush = (-(4)); }
}
if ($t(((s0.object_index == (68/*o_poop*/))))) {
$F.s_play.call(s0,(28/*s_spawn_heart*/),0.8,1);
if ($t(((($t(s0.dropHearts) && ($G.bossLevel == "")) && (!($t($G.noHearts))))))) {
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
s0.a.value = 50;
}
if ($t((((s0.actualX > 180) && (s0.actualX < $oi(15).levelBorder))))) {
if ($t(((((s0.sprite_index == (302/*s_poop*/)) && ($G.bossLevel == "")) && (!($t($G.noCoins))))))) {
if ($t((($f.irandom.call(s0,(10 - $f.ceil.call(s0,($oi(15).totalwaves / 10)))) == 1)))) { $F.drop_coin.call(s0,true); }
}
if ($t(((((s0.sprite_index == (303/*s_poop_golden*/)) && ($G.bossLevel == "")) && (!($t($G.noCoins))))))) {
$F.s_play.call(s0,(45/*s_golden_poop*/),0.95,1.1);
for (let $r1 = 0, $r1n = (8); $r1 < $r1n; $r1++) {
s0.a = $F.drop_coin.call(s0,true);
s0.a.limit = ((s0.y + 5) + $f.random.call(s0,16));
}
}
if ($t(((s0.sprite_index == (304/*s_poop_blizzard*/))))) { $F.instance_fart_frozen.call(s0,0,s0.x,(s0.y - 20)); }
if ($t(($F.check_item.call(s0,0,11)))) {
for (s0.i = 270; (s0.i < 460); s0.i += 90) {
s0.fl = $F.instance_create.call(s0,s0.x,s0.y,(92/*o_squirt*/));
s0.fl.pushed = 1;
s0.fl.pusheddir = s0.i;
if ($t(((s0.sprite_index == (303/*s_poop_golden*/))))) {
s0.fl.sprite_index = (232/*dip_golden*/);
s0.fl.damage = 80;
s0.fl.bloodtype = (179/*s_blood_orange*/);
} else { if ($t(((s0.sprite_index == (304/*s_poop_blizzard*/))))) {
s0.fl.sprite_index = (234/*dip_blizzard*/);
s0.fl.damage = 40;
s0.fl.bloodtype = (173/*s_blood_frozen*/);
} else {
s0.fl.sprite_index = (233/*o_dip_ingame*/);
s0.fl.damage = 40;
} }
s0.fl.immunedToGases = true;
s0.fl.greed = 0;
s0.fl.charmed = 1;
s0.fl.maxhp = 60;
s0.fl.hp = 60;
s0.fl.hpbaroffset = 45;
s0.fl.enemyDeathSound = $f.choose.call(s0,(5/*s_baby_death_1*/),(6/*s_baby_death_2*/),(7/*s_baby_death_3*/));
}
}
if ($t((s0.superPoopyImpRitual))) {
s0.bby = $F.place_baby.call(s0,0,7,38,false,false);
s0.bby.pilled = 60;
s0.bby.boop = 3;
s0.bby.goodpilled = true;
s0.bby.smartpilled = true;
} else {
$F.clear_spot.call(s0,(-(22)),(-(33)),0);
}
}
}
if ($t((((s0.object_index == (69/*o_sorbet*/)) || (s0.object_index == (70/*o_iceberg*/)))))) {
if ($t(((($t(s0.dropHearts) && ($G.bossLevel == "")) && (!($t($G.noHearts))))))) {
s0.a = $F.instance_create.call(s0,s0.x,(s0.y - 8),(77/*o_pickup_heart*/));
s0.a.limit = (s0.y + 10);
s0.a.direction = $f.random_range.call(s0,80,100);
s0.a.speed = 1;
s0.a.value = 50;
}
if ($t(((s0.object_index == (69/*o_sorbet*/))))) { $F.s_play.call(s0,(115/*s_fly_impact*/),1.1,1.25); }
if ($t(((s0.object_index == (70/*o_iceberg*/))))) {
if ($t(((s0.sprite_index == (306/*s_iceberg*/))))) { $F.s_play.call(s0,$f.choose.call(s0,(80/*s_tear_frozen_splash1*/),(81/*s_tear_frozen_splash2*/),(82/*s_tear_frozen_splash3*/)),0.9,1.1); }
if ($t(((s0.sprite_index == (307/*s_safe*/))))) { $F.s_play.call(s0,(72/*s_safe_broken*/),0.9,1.1); }
}
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.sprite_index = (192/*s_web_explosion*/);
s0.a.image_blend = $f.make_colour_rgb.call(s0,135,28,28);
s0.a.image_speed = $F.gn.call(s0,0.66);
s0.a.image_alpha = 0.8;
if ($t(((s0.trappedbaby == (-(1)))))) {
if ($t(((($f.irandom.call(s0,6) < 2) && (s0.sprite_index == (307/*s_safe*/)))))) {
s0.gap = $F.instance_create.call(s0,s0.actualX,(s0.actualY + 6),(88/*o_hardhead*/));
s0.gap.maxhp = 240;
s0.gap.hp = 240;
} else {
s0.gap = $F.instance_create.call(s0,s0.actualX,(s0.actualY + 6),(82/*o_gaper*/));
s0.gap.sprite_index = (205/*o_gaper_ingame*/);
s0.gap.drawLayer = (209/*o_gaper_layer*/);
}
}
if ($t((((s0.actualX > 180) && (s0.actualX < $oi(15).levelBorder))))) {
if ($t(((s0.trappedbaby != (-(1)))))) {
s0.bby = $F.place_baby.call(s0,0,7,s0.trappedbaby,false,false);
if ($t(((s0.trappedbabyhp != (-(1)))))) { s0.bby.hp = s0.trappedbabyhp; }
if ($t(((s0.trappedbabystrong != (-(1)))))) { s0.bby.strong = s0.trappedbabystrong; }
if ($t(((s0.trappedbabyexcited != (-(1)))))) { s0.bby.excited = s0.trappedbabyexcited; }
if ($t(((s0.trappedbabysmart != (-(1)))))) { s0.bby.smartByBook = s0.trappedbabysmart; }
if ($t(((s0.trappedbabyshoottype != (-(1)))))) { s0.bby.shoottype = s0.trappedbabyshoottype; }
if ($t((((s0.trappedbaby == 28) || (s0.trappedbaby == 29))))) { s0.bby.extinguished = true; }
s0.bby.image_xscale = s0.trappedbabyxscale;
} else { if ($t(((!($t(s0.dontLeaveSpot)))))) {
$F.clear_spot.call(s0,(-(22)),(-(33)),0);
} }
if ($t(((s0.object_index == (69/*o_sorbet*/))))) { $G.brokenSorbet += 1; }
}
}
}
if ($t((((!($t(s0.dead))) && $t((((s0.x < 180) || $t((((s0.x > $oi(15).levelBorder) && ($G.bossLevel != ""))))))))))) {
s0.hp = 0;
s0.hittimer = 2;
}
if ($t((s0.dead))) {
s0.touchedByMouse = false;
s0.minecart = false;
s0.alpha -= 0.025;
if ($t(((s0.alpha <= 0)))) { $f.instance_destroy.call(s0); }
}
if ($t((($t(s0.minecart) && ($G.mouse_type == 0))))) {
$F.scr_minecart_control.call(s0,(-(22)));
} else { if ($t(((($G.bossLevel == "") || $t(((($G.bossLevel != "") && (s0.x < $oi(15).levelBorder)))))))) {
s0.x += ((((s0.actualX - s0.x)) * $F.gn.call(s0,0.1)));
s0.y += ((((s0.actualY - s0.y)) * $F.gn.call(s0,0.1)));
} }
}
});
$EV("o_trite","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_trite","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.stomptimer = 0;
s0.maxhp = 250;
s0.hp = 250;
s0.hpbaroffset = 52;
s0.speedmod = 0.2;
s0.scale = 1.1;
s0.shadowscale = 1.2;
s0.greed = 3;
s0.drawLayer = (226/*o_trite_layer*/);
s0.explodedsprite = (228/*o_trite_exploded*/);
s0.comingthroughlastframe = 9.5;
s0.soundup = 0;
s0.soundup2 = 0;
s0.immunedToWebs = true;
s0.eatingtimer = 0;
s0.leaptimer = 0;
s0.leapx = 0;
s0.leapy = 0;
s0.leapmode = $f.choose.call(s0,(-(1)),1);
if ($t(((s0.x > $B.room_width)))) { s0.x = ($B.room_width + 52); }
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
}
});
$EV("o_trite","Draw","0",function(){ const s0 = this;
{
$inh(s0,"o_trite","Draw_0");
}
});
$EV("o_trite","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_trite","Step_0");
$F.check_pushed.call(s0,true);
var babyabove = $f.collision_rectangle.call(s0,(s0.x - 50),((s0.y - 5) - 45),(s0.x + 5),(((s0.y + 5)) - 45),(23/*o_baby*/),false,true);
var babyunder = $f.collision_rectangle.call(s0,(s0.x - 50),(((s0.y - 5)) + 45),(s0.x + 5),((s0.y + 5) + 45),(23/*o_baby*/),false,true);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((!($t(s0.attacking)))))) {
s0.leaptimer += $F.sped.call(s0,1,true);
if ($t(((s0.leaptimer < 140)))) {
if ($t(((s0.image_index >= 4.5)))) { s0.image_index = 0; }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
s0.canbepushed = true;
if ($t(((s0.y < 100)))) {
s0.leapx = (s0.x - ((45 * (-(s0.charmed)))));
if ($t(((((s0.x < 255) || (babyabove != (-(4)))) || (babyunder != (-(4))))))) { s0.leapy = s0.y; } else { s0.leapy = (s0.y + 45); }
if ($t(((s0.leapmode != 1)))) { s0.leapmode = 1; }
} else { if ($t(((s0.y > (($B.room_height - 75)))))) {
s0.leapx = (s0.x - ((45 * (-(s0.charmed)))));
if ($t(((((s0.x < 255) || (babyabove != (-(4)))) || (babyunder != (-(4))))))) { s0.leapy = s0.y; } else { s0.leapy = (s0.y - 45); }
if ($t(((s0.leapmode != (-(1)))))) { s0.leapmode = (-(1)); }
} else {
s0.leapx = (s0.x - ((45 * (-(s0.charmed)))));
if ($t(((((s0.x < 255) || (babyabove != (-(4)))) || (babyunder != (-(4))))))) { s0.leapy = s0.y; } else { s0.leapy = (s0.y + ((45 * s0.leapmode))); }
} }
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
} else {
if ($t((((s0.soundup == 0) && (s0.x < $B.room_width))))) {
s0.soundup = 1;
$F.s_play.call(s0,(119/*s_trite_jump*/),0.9,1.1);
}
if ($t(((s0.image_index < 4.5)))) { s0.image_index = 4.5; }
if ($t(((s0.image_index >= 9.5)))) {
s0.image_index = 9.5;
if ($t((((s0.soundup == 1) && (s0.x < $B.room_width))))) {
s0.soundup = 2;
$F.s_play.call(s0,(120/*s_trite_land*/),0.9,1.1);
}
}
s0.image_speed = $F.gn.call(s0,0.225);
s0.canbepushed = false;
s0.x += ((((s0.leapx - s0.x)) * $F.gn.call(s0,0.2)));
s0.y += ((((s0.leapy - s0.y)) * $F.gn.call(s0,0.2)));
if ($t(((s0.leaptimer > 170)))) {
if ($t(((s0.leapmode == (-(1)))))) { s0.leapmode = 1; } else { s0.leapmode = (-(1)); }
s0.leaptimer = $f.irandom_range.call(s0,(-(20)),0);
s0.soundup = 0;
}
s0.actualY = $f.floor.call(s0,(s0.y / 45));
s0.outOfTouch = 1;
}
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 9)))) { s0.image_index = 9; }
if ($t((((s0.image_index >= 10) && (s0.image_index < 11.5))))) {
if ($t(((s0.soundup2 == 0)))) {
s0.soundup2 = 1;
$F.s_play.call(s0,(119/*s_trite_jump*/),0.9,1.1);
}
}
if ($t(((s0.image_index >= 15)))) {
if ($t(((s0.soundup2 == 1)))) {
s0.soundup2 = 0;
$F.s_play.call(s0,(120/*s_trite_land*/),0.9,1.1);
}
}
s0.hspeed = 0;
s0.image_speed = $F.sped.call(s0,0.2,false);
if ($t(((s0.target != (-(4)))))) {
if ($t(((s0.image_index >= 12)))) {
if ($t(((s0.eatingtimer == 1)))) {
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
$F.hit_baby.call(s1,s0.damage,(4/*s_baby_hit*/));
if ($t(((s1.type == 23)))) {
for (const s2 of $with(s1, (s0))) { $F.hit_enemy.call(s2,(s2.damage * 3),(4/*s_baby_hit*/),"hitFace"); }
}
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) { $F.hit_tile.call(s1,s0.damage,(4/*s_baby_hit*/)); }
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) { $F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace"); }
}
s0.eatingtimer = 0;
}
} else {
s0.eatingtimer = 1;
}
s0.tg = $F.instance_target_forenemy.call(s0,(s0.x - ((50 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((!($t(s0.tg))) || (s0.target != s0.tg.id))))) { s0.target = (-(4)); }
}
}
}
if ($t((((s0.target != (-(4))) && (s0.leaptimer < 140))))) {
s0.attacking = true;
} else {
if ($t(((s0.image_index >= 16)))) { s0.attacking = false; }
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((50 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t(((((baby != (-(4))) && (s0.leaptimer < 140)) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
}
}
});
$EV("o_unusualFloor","Draw","0",function(){ const s0 = this;
{
return;
}
});
$EV("o_whale","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_whale","Create_0");
s0.attacking = false;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.maxhp = 1000;
s0.hp = 1000;
s0.hpbaroffset = 70;
s0.speedmod = $f.random_range.call(s0,0.25,0.325);
s0.scale = 1.125;
s0.shadowscale = 1.125;
s0.immunedToWebs = true;
s0.immunedToFrozen = true;
s0.immunedToGases = true;
s0.canBeChampion = false;
s0.canbepushed = false;
s0.greed = 9;
s0.flying = true;
s0.toughtopush = true;
s0.toughtokill = true;
s0.comingthroughlastframe = 3.5;
s0.enemyDeathSound = (30/*s_boom*/);
s0.bloodexplosiontype = (-(1));
s0.bloodtype = (-(1));
s0.damage = 400;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.eatenBaby = (-(1));
}
});
$EV("o_whale","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_whale","Step_0");
$F.check_pushed.call(s0,false);
if ($t((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t(((s0.charmed == 1)))) {
s0.eatenBaby = (-(1));
s0.image_xscale = 1;
}
if ($t(((!($t(s0.attacking)))))) {
if ($t(((s0.pushed == 0)))) { s0.hspeed = (((-($F.sped.call(s0,(s0.speedmod * ((1 + ((s0.eatenBaby != (-(1))))))),true))) * (-(s0.charmed))) * s0.image_xscale); }
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 2),true);
if ($t((((s0.charmed == (-(1))) && (s0.eatenBaby != (-(1))))))) {
s0.image_xscale = (-(1));
if ($t(((s0.image_index < 11)))) { s0.image_index = 11; }
s0.draw_evil_eye = false;
} else {
s0.image_xscale = 1;
if ($t(((s0.image_index >= 3.5)))) { s0.image_index = 0; }
s0.draw_evil_eye = true;
}
if ($t((((s0.outOfTouch > 0) && (s0.pushed == 0))))) { $F.gridFix.call(s0); }
}
if ($t((s0.attacking))) {
if ($t(((s0.image_index < 4)))) { s0.image_index = 4; }
if ($t(((s0.pushed == 0)))) { s0.hspeed = 0; }
s0.image_speed = $F.sped.call(s0,0.125,false);
if ($t(((s0.eatingtimer == 0)))) {
$F.s_play.call(s0,$f.choose.call(s0,(136/*s_stoner_scream1*/),(137/*s_stoner_scream2*/)),0.9,1);
s0.eatingtimer = 1;
}
if ($t(((s0.target != (-(4)))))) {
if ($t((((s0.eatingtimer == 1) && (s0.image_index >= 7))))) {
var push = 0;
if ($t(((s0.charmed == (-(1)))))) { push = 180; } else { push = 0; }
s0.pusheddir = push;
$F.s_play.call(s0,(143/*s_whale_chew*/),0.85,1.1);
for (const s1 of $with(s0, (s0.target))) {
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (67/*o_tile*/))))) {
s1.hp = 0;
s0.pushed = 0.44;
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (23/*o_baby*/))))) {
if ($t(((s1.shadowDefense > 0)))) {
s1.shadowDefense -= 200;
s0.pusheddir = (180 - push);
$F.s_play.call(s1,(67/*s_shadowShield_block*/),0.9,1.1);
s0.pushed = 1.2;
} else {
s0.eatenBaby = s1.type;
s1.hp = 0;
s0.pushed = 0.44;
}
}
if ($t((($f.object_get_parent.call(s1,s1.object_index) == (81/*o_enemy*/))))) {
if ($t((s1.toughtokill))) {
$F.hit_enemy.call(s1,s0.damage,(4/*s_baby_hit*/),"hitFace");
s0.pushed = 0.22;
} else {
if ($t(((s0.charmed == (-(1)))))) {
if ($t(((s1.greed > 0)))) { s0.eatenBaby = 6; }
}
s1.dontSplit = true;
s1.hp = 0;
s0.pushed = 0.44;
}
}
}
s0.eatingtimer = 2;
}
}
if ($t(((s0.image_index >= 10.5)))) {
s0.attacking = false;
s0.eatingtimer = 0;
s0.target = (-(4));
}
}
}
if ($t(((((s0.x > (($B.room_width + 90))) && (s0.charmed == (-(1)))) && (s0.eatenBaby != (-(1))))))) { $f.instance_destroy.call(s0); }
if ($t(((s0.hp > ((s0.maxhp / 2)))))) { s0.sprite_index = (282/*whale*/); } else { s0.sprite_index = (283/*whale_damaged*/); }
if ($t(((s0.target != (-(4)))))) {
s0.attacking = true;
} else { if ($t(((s0.eatenBaby == (-(1)))))) {
var baby = $F.instance_target_forenemy.call(s0,(s0.x - ((30 * (-(s0.charmed))))),(s0.y - 5),(s0.x + ((5 * (-(s0.charmed))))),(s0.y + 5),false,true);
if ($t((((baby != (-(4))) && (s0.teleporting <= 0))))) { s0.target = baby.id; }
} }
}
});
$EV("o_william","Collision","o_baby",function(){ const s0 = this;
{
if ($t(((((((!($t(s0.pushed))) && (s0.charmed == (-(1)))) && $t($X.other.canbeseen)) && (s0.sprite_index != (339/*o_william_defused*/))) && (!($t($X.other.invincible))))))) {
for (const s1 of $with(s0, ($X.other))) {
if ($t(((s1.shadowDefense > 0)))) {
s1.shadowDefense = 0;
$F.s_play.call(s1,(67/*s_shadowShield_block*/),0.9,1.1);
} else {
if ($t((s1.minecart))) {
s1.sp = $F.instance_create.call(s1,(s1.x - 22),(s1.y - 40),(17/*o_spot*/));
s1.sp.actualX = (s1.actualX - 22);
s1.sp.actualY = (s1.actualY - 40);
s1.sp.minecart = true;
s1.sp.bottomRail = (s1.bottomRail - 40);
s1.sp.topRail = (s1.topRail - 40);
} else {
s1.sp = $F.instance_create.call(s1,(s1.x - 22),(s1.y - 40),(13/*o_firePit*/));
s1.sp.actualX = (s1.actualX - 22);
s1.sp.actualY = (s1.actualY - 40);
if ($t(((s0.sprite_index == (178/*o_william_blue*/))))) {
s1.sp.sprite_index = $f.choose.call(s1,(168/*s_firePitBlue1*/),(64/*s_firePitBlue2*/),(336/*s_firePitBlue3*/),(74/*s_firePitBlue4*/));
s1.sp.firePitPower = 3000;
} else {
s1.sp.sprite_index = $f.choose.call(s1,(335/*s_firePit1*/),(52/*s_firePit2*/),(165/*s_firePit3*/),(333/*s_firePit4*/));
}
}
s1.dontLeaveSpot = true;
s1.packed = true;
$f.instance_destroy.call(s1);
}
}
var fireSprite = (197/*s_flameburst*/);
if ($t(((s0.sprite_index == (178/*o_william_blue*/))))) { fireSprite = (198/*s_flameburst_blue*/); }
s0.ex = $F.instance_create.call(s0,$X.other.x,$X.other.y,(105/*explosion*/));
s0.ex.sprite_index = fireSprite;
s0.ex.image_speed = $F.gn.call(s0,0.3);
s0.ex.image_xscale = 1.6;
$F.s_play.call(s0,(236/*s_william_burn*/),0.95,1.05);
$G.shake = 6;
$f.instance_destroy.call(s0);
}
}
});
$EV("o_william","Collision","o_enemy",function(){ const s0 = this;
{
if ($t((((((s0.pushed == 0) && (s0.sprite_index != (339/*o_william_defused*/))) && (!($t($X.other.fliesabovebabies)))) && $t((($t(((($X.other.charmed == 1) && (s0.charmed == (-(1)))))) || $t(((($X.other.charmed == (-(1))) && (s0.charmed == 1))))))))))) {
for (const s1 of $with(s0, ($X.other))) {
s1.frozen = 0;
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
} }
} else {
s1.killedbyexplosion = true;
s1.hp -= 2000;
}
}
var fireSprite = (197/*s_flameburst*/);
if ($t(((s0.sprite_index == (178/*o_william_blue*/))))) { fireSprite = (198/*s_flameburst_blue*/); }
s0.ex = $F.instance_create.call(s0,$X.other.x,$X.other.y,(105/*explosion*/));
s0.ex.sprite_index = fireSprite;
s0.ex.image_speed = $F.gn.call(s0,0.3);
s0.ex.image_xscale = 1.6;
$F.s_play.call(s0,(236/*s_william_burn*/),0.95,1.05);
$G.shake = 6;
$f.instance_destroy.call(s0);
}
}
});
$EV("o_william","Collision","o_tile",function(){ const s0 = this;
{
if ($t((((s0.pushed == 0) && (s0.charmed == 1))))) {
for (const s1 of $with(s0, ($X.other))) { $F.hit_tile.call(s1,s0.damage,(115/*s_fly_impact*/)); }
if ($t(((s0.sprite_index == (213/*o_fly_idle*/))))) {
s0.a = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
s0.a.image_xscale = (s0.scale * (-(s0.charmed)));
if ($t(((s0.charmed == 1)))) { s0.a.sprite_index = (216/*fly_explode_charmed*/); } else { s0.a.sprite_index = (215/*fly_explode*/); }
} else {
s0.ex = $F.instance_create.call(s0,s0.x,s0.y,(105/*explosion*/));
if ($t(((s0.frozen > 0.66)))) { s0.ex.sprite_index = (161/*blood_explosion_frozen*/); }
}
$f.instance_destroy.call(s0);
}
}
});
$EV("o_william","Create","0",function(){ const s0 = this;
{
$inh(s0,"o_william","Create_0");
s0.maxhp = 120;
s0.hp = 120;
s0.hpbaroffset = 48;
s0.speedmod = $f.random_range.call(s0,0.55,0.66);
s0.damage = 80;
s0.drawLayer = (332/*o_william_layer*/);
s0.bloodexplosiontype = (184/*poof_baby*/);
s0.enemyDeathSound = (237/*s_william_crisp*/);
s0.bloodtype = (179/*s_blood_orange*/);
s0.scale = 1.1;
s0.shadowscale = 1.1;
s0.target = (-(4));
s0.eatingtimer = 0;
s0.greed = 0;
s0.canBeChampion = false;
s0.immunedToFire = true;
s0.flying = true;
s0.type = $F.get_type_from_enemy.call(s0,s0.object_index);
s0.defuseTimer = 0;
}
});
$EV("o_william","Destroy","0",function(){ const s0 = this;
{
$inh(s0,"o_william","Destroy_0");
}
});
$EV("o_william","Step","0",function(){ const s0 = this;
{
$inh(s0,"o_william","Step_0");
$F.check_pushed.call(s0,false);
s0.image_speed = $F.sped.call(s0,(s0.speedmod / 3),false);
if ($t(((((((s0.hp > 0) && (!($t(s0.comingthrough)))) && (s0.pushed == 0)) && (s0.teleporting <= 0)) && (s0.draggedAway <= 0))))) {
if ($t((((s0.sprite_index != (339/*o_william_defused*/)) || $t((((s0.sprite_index == (339/*o_william_defused*/)) && (s0.defuseTimer >= 60)))))))) {
s0.hspeed = ((((-($F.sped.call(s0,s0.speedmod,false))) * (-(s0.charmed))) * s0.image_xscale) * (($t(((s0.image_index < 3))) ? 0.7 : 1.115)));
if ($t(((s0.outOfTouch > 0)))) { $F.gridFix.call(s0); }
}
if ($t((((s0.charmed == (-(1))) && (s0.defuseTimer >= 60))))) {
s0.image_xscale = (-(1));
s0.draw_evil_eye = false;
} else {
s0.image_xscale = 1;
s0.draw_evil_eye = true;
}
}
if ($t(((((s0.x > (($B.room_width + 90))) && (s0.charmed == (-(1)))) && (s0.image_xscale < 0))))) { $f.instance_destroy.call(s0); }
if ($t((((s0.sprite_index == (339/*o_william_defused*/)) && (s0.defuseTimer < 60))))) { s0.defuseTimer += $F.gn.call(s0,1); }
if ($t((((s0.frozen > 0) && (s0.sprite_index == (291/*o_william_idle*/)))))) {
$F.s_play.call(s0,(237/*s_william_crisp*/),0.9,1.1);
s0.sprite_index = (339/*o_william_defused*/);
}
}
});
$EV("prop_spawner","Create","0",function(){ const s0 = this;
{
s0.timer = 0;
s0.t = 0;
s0.chance = 20;
s0.dist = 250;
s0.hardmodeHands = false;
s0.hands = false;
if ($t(((($G.bossLevel == "") && $t(((($G.level >= 9) || $t($F.check_curse.call(s0,4))))))))) { s0.hands = true; }
}
});
$EV("prop_spawner","Step","0",function(){ const s0 = this;
{
if ($t((((s0.t == 0) && $t((($t(s0.hands) || $t(s0.hardmodeHands)))))))) { $F.s_play.call(s0,(58/*s_mom_laugh*/),0.9,1); }
s0.t += $F.gn.call(s0,1);
if ($t((((s0.t > 120) && (!($t(s0.hardmodeHands))))))) {
s0.timer += 6;
var subj = $f.collision_line.call(s0,(640 - $f.random_range.call(s0,0,s0.dist)),s0.timer,640,s0.timer,(17/*o_spot*/),false,true);
if ($t((((((subj != (-(4))) && ($f.irandom.call(s0,s0.chance) < 2)) && ($f.instance_number.call(s0,(67/*o_tile*/)) < 5)) && (!($t(s0.hands))))))) {
for (const s1 of $with(s0, (subj))) {
s1.bb = $F.instance_create.call(s1,(s1.x + 22),(s1.y + 33),(68/*o_poop*/));
s1.bb.actualX = (s1.actualX + 22);
s1.bb.actualY = (s1.actualY + 33);
s1.bb.fallY = (-(400));
s1.bb.fallSound = false;
if ($t((((s1.object_index == (69/*o_sorbet*/)) || (s1.object_index == (70/*o_iceberg*/)))))) { s1.bb.trappedbaby = (-(1)); }
if ($t((s1.minecart))) {
s1.bb.minecart = true;
s1.bb.bottomRail = (s1.bottomRail + 33);
s1.bb.topRail = (s1.topRail + 33);
}
$f.instance_destroy.call(s1);
}
}
var subj2 = $f.collision_line.call(s0,360,s0.timer,180,s0.timer,(23/*o_baby*/),false,true);
if ($t((((((subj2 != (-(4))) && ($f.irandom.call(s0,$f.round.call(s0,(s0.chance / 2))) < 2)) && ($F.moms_hands_number.call(s0,false) < 3)) && $t(s0.hands))))) {
for (const s1 of $with(s0, (subj2))) {
if ($t(((!($t($f.position_meeting.call(s1,s1.x,s1.y,(99/*o_moms_hand*/)))))))) {
s1.hand = $F.instance_create.call(s1,s1.x,s1.y,(99/*o_moms_hand*/));
s1.hand.target = s1.id;
} else {
s1.hand = $F.instance_create.call(s1,(608 - $f.choose.call(s1,0,45,90)),((45 + $f.choose.call(s1,0,45,90,135,180,225)) + 40),(99/*o_moms_hand*/));
s1.hand.bringsEnemies = true;
}
}
}
if ($t((((s0.timer > $B.room_height) && ($G.bossLevel == ""))))) {
if ($t(($G.hardmode))) {
s0.ps = $F.instance_create.call(s0,s0.x,s0.y,(108/*prop_spawner*/));
s0.ps.hardmodeHands = true;
}
$f.instance_destroy.call(s0);
}
}
if ($t((((s0.t > 120) && $t(s0.hardmodeHands))))) {
s0.timer += 3;
var yRaw = $f.floor.call(s0,(s0.timer / 45));
if ($t((((((($f.irandom.call(s0,$f.round.call(s0,(s0.chance / 2))) < 2) && ($F.moms_hands_number.call(s0,true) < 4)) && (s0.timer > 60)) && (s0.timer < (($B.room_height - 60)))) && (!($t($f.collision_line.call(s0,180,(((yRaw * 45)) + 40),640,(((yRaw * 45)) + 40),(99/*o_moms_hand*/),false,true)))))))) {
s0.hand = $F.instance_create.call(s0,(640 - $f.random_range.call(s0,20,80)),(((yRaw * 45)) + 40),(99/*o_moms_hand*/));
s0.hand.bringsEnemies = true;
var iter = 0;
var guy;
do {
guy = $f.choose.call(s0,$G.en1_1,$G.en1_2,$G.en1_3);
if ($t(((($G.level >= 5) && ($G.level <= 7))))) { guy = $f.choose.call(s0,$G.en2_1,$G.en2_2,$G.en2_3); }
if ($t(((($G.level >= 9) && ($G.level <= 11))))) { guy = $f.choose.call(s0,$G.en3_1,$G.en3_2); }
if ($t((((++iter) > 100)))) { guy = (82/*o_gaper*/); }
s0.hand.bringsWho = guy;
} while (!($t(((guy != (-(1)))))));
}
if ($t(((s0.timer > $B.room_height)))) { $f.instance_destroy.call(s0); }
}
}
});
$EV("tear_normal","Create","0",function(){ const s0 = this;
{
$inh(s0,"tear_normal","Create_0");
s0.image_speed = 0;
s0.lastanimatedframe = 0;
s0.img = 0;
}
});
$EV("tear_normal","Step","0",function(){ const s0 = this;
{
$inh(s0,"tear_normal","Step_0");
s0.image_xscale += ((((1 - s0.image_xscale)) * 0.066));
s0.image_yscale += ((((1 - s0.image_yscale)) * 0.066));
if ($t((s0.dead))) {
if ($t(((s0.shadowscale > 0)))) { s0.shadowscale -= 0.1; }
s0.image_index = s0.img;
s0.img += s0.image_speed;
s0.speed = 0;
if ($t(((s0.sprite_index == (145/*tear_egg*/))))) { s0.image_speed = $F.gn.call(s0,0.366); } else { s0.image_speed = $F.gn.call(s0,0.6); }
if ($t(((s0.sprite_index == (159/*tear_tornado*/))))) {
s0.image_alpha -= 0.1;
if ($t(((s0.image_alpha <= 0)))) { $f.instance_destroy.call(s0); }
} else { if ($t((((s0.img > ((s0.image_number - 1))) || $t(s0.fiery))))) {
if ($t(((s0.img < s0.lastanimatedframe)))) { s0.img = s0.lastanimatedframe; }
$f.instance_destroy.call(s0);
} }
} else {
if ($t(((s0.shadowscale < 0.5)))) { s0.shadowscale += 0.1; }
if ($t(((s0.image_index > ((s0.lastanimatedframe + 1.5)))))) { s0.image_index = 0; }
}
}
});
$EV("wave_spawner","Create","0",function(){ const s0 = this;
{
s0.timer = 0;
s0.rpt = $f.min.call(s0,5,$f.ceil.call(s0,($oi(15).totalwaves / 10)));
if ($t(($G.onePerWave))) { s0.rpt = 1; }
s0.last_spawn = 0;
}
});
$EV("wave_spawner","Step","0",function(){ const s0 = this;
{
s0.timer += $F.gn.call(s0,1);
var t = $div(s0.timer,10);
if ($t((((((t % 9)) == 0) && (s0.last_spawn < t))))) {
for (var i = 0; (i < 6); (i++)) {
var en = $F.spawn_enemy.call(s0,(((s0.x + 720) + ((20 * ((s0.timer / 90))))) + $f.random.call(s0,30)),(((s0.y + 40) + 45) + ((i * 45))));
if ($t((($G.challengeType == 1)))) {
en.ifoundspeed = true;
en.canBeChampion = false;
}
}
s0.last_spawn = t;
}
if ($t(((t > ((((s0.rpt * 9)) + 2)))))) { $f.instance_destroy.call(s0); }
}
});
$EV("web","Create","0",function(){ const s0 = this;
{
s0.timer = 0;
s0.image_speed = 0;
s0.image_index = $f.choose.call(s0,0,1,2);
s0.image_xscale = 1.2;
s0.image_yscale = 1.2;
s0.image_angle = $f.random.call(s0,360);
}
});
$EV("web","Draw","0",function(){ const s0 = this;
{
return;
}
});
$EV("web","Step","0",function(){ const s0 = this;
{
s0.timer += $F.gn.call(s0,1);
if ($t(((s0.timer < 200)))) {
s0.image_xscale += ((((1 - s0.image_xscale)) * $F.gn.call(s0,0.1)));
s0.image_yscale += ((((1 - s0.image_yscale)) * $F.gn.call(s0,0.1)));
}
if ($t(((s0.timer > 200)))) {
if ($t(((s0.image_xscale > 0)))) {
s0.image_xscale -= 0.001;
s0.image_yscale -= 0.001;
s0.image_alpha -= 0.0125;
}
if ($t(((s0.image_alpha <= 0)))) { $f.instance_destroy.call(s0); }
}
}
});