# Exemples

En pointillé : le polygone original. En gris : le polygone transformé.

## Triangle avec trois transformations

Points : A(1, 1), B(4, 1), C(2, 3)

1. T1 : échelle horizontale, k = 2
2. T2 : symétrie axe x
3. T3 : rotation 90°

```
M = T3 x T2 x T1

    0  1  0
M = 2  0  0
    0  0  1
```

Résultat : A'(1, 2), B'(1, 8), C'(3, 4)

![Triangle](images/triangle.png)

## Quadrilatère avec deux transformations

Points : A(1, 1), B(4, 1), C(5, 3), D(2, 3)

1. T1 : homothétie, k = 2
2. T2 : symétrie axe y

```
M = T2 x T1

    -2  0  0
M =  0  2  0
     0  0  1
```

Résultat : A'(-2, 2), B'(-8, 2), C'(-10, 6), D'(-4, 6)

![Quadrilatère](images/quadrilatere.png)

## Translation combinée avec une rotation

Points : A(2, 1), B(5, 1), C(4, 3)

### Rotation 90° puis translation (3, -2)

```
    0  -1   3
M = 1   0  -2
    0   0   1
```

Résultat : A'(2, 0), B'(2, 3), C'(0, 2)

![Rotation puis translation](images/rotation_translation.png)

### Translation (3, -2) puis rotation 90°

```
    0  -1  2
M = 1   0  3
    0   0  1
```

Résultat : A'(1, 5), B'(1, 8), C'(-1, 7)

![Translation puis rotation](images/translation_rotation.png)

Les deux résultats sont différents : l'ordre des transformations compte.

## L'application

![Application](images/application.png)
