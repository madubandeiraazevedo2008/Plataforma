const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Camera3D,
		C3.Plugins.Sprite,
		C3.Behaviors.Sin,
		C3.Behaviors.Platform,
		C3.Behaviors.bound,
		C3.Behaviors.solid,
		C3.Plugins.Text,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout
	];
};
self.C3_JsPropNameTable = [
	{srite: 0},
	{Sprite2: 0},
	{Senóide: 0},
	{Plataforma: 0},
	{RestritoAoLayout: 0},
	{bolha: 0},
	{Sólido: 0},
	{Senóide6: 0},
	{Cain: 0},
	{morango: 0},
	{plataforma2: 0},
	{plataforma1: 0},
	{limbo: 0},
	{parabens_1: 0},
	{perdeu: 0},
	{pontos: 0},
	{bb1: 0},
	{contagempontos: 0}
];

self.InstanceType = {
	srite: class extends self.IInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	bolha: class extends self.ISpriteInstance {},
	Cain: class extends self.ISpriteInstance {},
	morango: class extends self.ISpriteInstance {},
	plataforma2: class extends self.ISpriteInstance {},
	plataforma1: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	parabens_1: class extends self.ITextInstance {},
	perdeu: class extends self.ITextInstance {},
	pontos: class extends self.ITextInstance {},
	bb1: class extends self.ISpriteInstance {}
}