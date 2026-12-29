# Lamp and motorcycle renders

Blender 4.0 scripts behind `src/assets/images/aux-lamp-*.webp` and `motorcycle-*.webp`. `kit.py` holds the shared
helpers. Run from this folder (output folder, size, then what to render):

```powershell
& "C:\Program Files\Blender Foundation\Blender 4.0\blender.exe" -b --factory-startup -P lamp.py -- out 1.1 off,white,amber,beam
& "C:\Program Files\Blender Foundation\Blender 4.0\blender.exe" -b --factory-startup -P bike.py -- out 1 side,top
```

Files are written as `lamp-<state>.webp` and `bike-<view>.webp`.
