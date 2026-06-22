const FORMULAS = [
  {
    "id": "slope-formula",
    "name": "Slope Formula",
    "category": "Algebra",
    "topic": "Linear Equations",
    "latex": "m=\\frac{y_2-y_1}{x_2-x_1}",
    "meaning": "Calculates the steepness of a line using two points.",
    "conditions": "x\u2082\u2260x\u2081.",
    "example": "For (1,2),(3,6), m=2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Point-Slope Form",
      "Slope-Intercept Form"
    ],
    "relatedConcepts": [
      "Slope",
      "Intercepts",
      "Rate of Change",
      "Graphing Lines",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Point-Slope Form"
    ]
  },
  {
    "id": "point-slope-form",
    "name": "Point-Slope Form",
    "category": "Algebra",
    "topic": "Linear Equations",
    "latex": "y-y_1=m(x-x_1)",
    "meaning": "Writes a line from one point and its slope.",
    "conditions": "Non-vertical line.",
    "example": "m=3 through (2,5): y-5=3(x-2).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Slope Formula"
    ],
    "relatedConcepts": [
      "Slope",
      "Intercepts",
      "Rate of Change",
      "Graphing Lines",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Slope Formula"
    ]
  },
  {
    "id": "slope-intercept-form",
    "name": "Slope-Intercept Form",
    "category": "Algebra",
    "topic": "Linear Equations",
    "latex": "y=mx+b",
    "meaning": "Represents a line using slope and y-intercept.",
    "conditions": "Non-vertical line.",
    "example": "y=2x+3 has slope 2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Slope Formula"
    ],
    "relatedConcepts": [
      "Slope",
      "Intercepts",
      "Rate of Change",
      "Graphing Lines",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Slope Formula"
    ]
  },
  {
    "id": "standard-linear-form",
    "name": "Standard Linear Form",
    "category": "Algebra",
    "topic": "Linear Equations",
    "latex": "Ax+By=C",
    "meaning": "Represents a line using coefficients A, B, and C.",
    "conditions": "A and B not both zero.",
    "example": "2x+3y=12.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Slope-Intercept Form"
    ],
    "relatedConcepts": [
      "Slope",
      "Intercepts",
      "Rate of Change",
      "Graphing Lines",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Slope-Intercept Form"
    ]
  },
  {
    "id": "two-point-line-form",
    "name": "Two-Point Line Form",
    "category": "Algebra",
    "topic": "Linear Equations",
    "latex": "y-y_1=\\frac{y_2-y_1}{x_2-x_1}(x-x_1)",
    "meaning": "Finds a line using two points.",
    "conditions": "x\u2082\u2260x\u2081.",
    "example": "Use two points to build the slope.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Slope Formula"
    ],
    "relatedConcepts": [
      "Slope",
      "Intercepts",
      "Rate of Change",
      "Graphing Lines",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Slope Formula"
    ]
  },
  {
    "id": "distance-formula",
    "name": "Distance Formula",
    "category": "Algebra",
    "topic": "Coordinate Geometry",
    "latex": "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
    "meaning": "Finds distance between two coordinate points.",
    "conditions": "Cartesian plane.",
    "example": "Distance (0,0) to (3,4) is 5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Theorem"
    ],
    "relatedConcepts": [
      "Coordinate Plane",
      "Distance",
      "Midpoint",
      "Graphing",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Pythagorean Theorem"
    ]
  },
  {
    "id": "midpoint-formula",
    "name": "Midpoint Formula",
    "category": "Algebra",
    "topic": "Coordinate Geometry",
    "latex": "M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)",
    "meaning": "Finds the midpoint between two points.",
    "conditions": "Cartesian plane.",
    "example": "Midpoint of (2,4),(6,10) is (4,7).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Distance Formula"
    ],
    "relatedConcepts": [
      "Coordinate Plane",
      "Distance",
      "Midpoint",
      "Graphing",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Distance Formula"
    ]
  },
  {
    "id": "section-formula",
    "name": "Section Formula",
    "category": "Algebra",
    "topic": "Coordinate Geometry",
    "latex": "P=\\left(\\frac{mx_2+nx_1}{m+n},\\frac{my_2+ny_1}{m+n}\\right)",
    "meaning": "Divides a segment internally in ratio m:n.",
    "conditions": "m+n\u22600.",
    "example": "Used for coordinate division.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Midpoint Formula"
    ],
    "relatedConcepts": [
      "Coordinate Plane",
      "Distance",
      "Midpoint",
      "Graphing",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Midpoint Formula"
    ]
  },
  {
    "id": "quadratic-formula",
    "name": "Quadratic Formula",
    "category": "Algebra",
    "topic": "Quadratics",
    "latex": "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
    "meaning": "Solves any quadratic equation in standard form.",
    "conditions": "ax\u00b2+bx+c=0, a\u22600.",
    "example": "x\u00b2-5x+6=0 gives 2,3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Discriminant",
      "Vertex X-Coordinate"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Roots",
      "Vertex",
      "Discriminant",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Zeros"
    ]
  },
  {
    "id": "discriminant",
    "name": "Discriminant",
    "category": "Algebra",
    "topic": "Quadratics",
    "latex": "\\Delta=b^2-4ac",
    "meaning": "Determines type and number of quadratic roots.",
    "conditions": "For ax\u00b2+bx+c=0.",
    "example": "\u0394>0 two real roots.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Quadratic Formula"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Roots",
      "Vertex",
      "Discriminant",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Quadratic Formula"
    ]
  },
  {
    "id": "vertex-x-coordinate",
    "name": "Vertex X-Coordinate",
    "category": "Algebra",
    "topic": "Quadratics",
    "latex": "x_v=-\\frac{b}{2a}",
    "meaning": "Finds the x-coordinate of a parabola vertex.",
    "conditions": "For y=ax\u00b2+bx+c.",
    "example": "y=x\u00b2-6x+8 gives x\u1d65=3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Vertex Form"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Roots",
      "Vertex",
      "Discriminant",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Vertex Form"
    ]
  },
  {
    "id": "vertex-form",
    "name": "Vertex Form",
    "category": "Algebra",
    "topic": "Quadratics",
    "latex": "y=a(x-h)^2+k",
    "meaning": "Represents a parabola using vertex (h,k).",
    "conditions": "a\u22600.",
    "example": "Vertex is (h,k).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Vertex X-Coordinate"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Roots",
      "Vertex",
      "Discriminant",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Vertex X-Coordinate"
    ]
  },
  {
    "id": "completing-square-identity",
    "name": "Completing Square Identity",
    "category": "Algebra",
    "topic": "Quadratics",
    "latex": "x^2+bx=\\left(x+\\frac{b}{2}\\right)^2-\\left(\\frac{b}{2}\\right)^2",
    "meaning": "Rewrites a quadratic expression by completing the square.",
    "conditions": "Coefficient of x\u00b2 is 1.",
    "example": "Used to derive quadratic formula.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Quadratic Formula"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Roots",
      "Vertex",
      "Discriminant",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Quadratic Formula"
    ]
  },
  {
    "id": "difference-of-squares",
    "name": "Difference of Squares",
    "category": "Algebra",
    "topic": "Factoring",
    "latex": "a^2-b^2=(a-b)(a+b)",
    "meaning": "Factors a difference of squares.",
    "conditions": "Both terms perfect squares.",
    "example": "x\u00b2-9=(x-3)(x+3).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Perfect Square Trinomial"
    ],
    "relatedConcepts": [
      "Polynomial Patterns",
      "Zeros",
      "Algebraic Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Perfect Square Trinomial"
    ]
  },
  {
    "id": "perfect-square-trinomial-plus",
    "name": "Perfect Square Trinomial Plus",
    "category": "Algebra",
    "topic": "Factoring",
    "latex": "a^2+2ab+b^2=(a+b)^2",
    "meaning": "Factors a trinomial square pattern.",
    "conditions": "Middle term is 2ab.",
    "example": "x\u00b2+6x+9=(x+3)\u00b2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Difference of Squares"
    ],
    "relatedConcepts": [
      "Polynomial Patterns",
      "Zeros",
      "Algebraic Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Difference of Squares"
    ]
  },
  {
    "id": "perfect-square-trinomial-minus",
    "name": "Perfect Square Trinomial Minus",
    "category": "Algebra",
    "topic": "Factoring",
    "latex": "a^2-2ab+b^2=(a-b)^2",
    "meaning": "Factors a trinomial square pattern.",
    "conditions": "Middle term is -2ab.",
    "example": "x\u00b2-10x+25=(x-5)\u00b2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Perfect Square Trinomial Plus"
    ],
    "relatedConcepts": [
      "Polynomial Patterns",
      "Zeros",
      "Algebraic Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Perfect Square Trinomial Plus"
    ]
  },
  {
    "id": "sum-of-cubes",
    "name": "Sum of Cubes",
    "category": "Algebra",
    "topic": "Factoring",
    "latex": "a^3+b^3=(a+b)(a^2-ab+b^2)",
    "meaning": "Factors a sum of cubes.",
    "conditions": "Both terms cubes.",
    "example": "x\u00b3+8=(x+2)(x\u00b2-2x+4).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Difference of Cubes"
    ],
    "relatedConcepts": [
      "Polynomial Patterns",
      "Zeros",
      "Algebraic Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Difference of Cubes"
    ]
  },
  {
    "id": "difference-of-cubes",
    "name": "Difference of Cubes",
    "category": "Algebra",
    "topic": "Factoring",
    "latex": "a^3-b^3=(a-b)(a^2+ab+b^2)",
    "meaning": "Factors a difference of cubes.",
    "conditions": "Both terms cubes.",
    "example": "x\u00b3-8=(x-2)(x\u00b2+2x+4).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sum of Cubes"
    ],
    "relatedConcepts": [
      "Polynomial Patterns",
      "Zeros",
      "Algebraic Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Sum of Cubes"
    ]
  },
  {
    "id": "exponent-product-rule",
    "name": "Exponent Product Rule",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "a^m a^n=a^{m+n}",
    "meaning": "Multiplies same bases by adding exponents.",
    "conditions": "Same base.",
    "example": "x\u00b3x\u2075=x\u2078.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Exponent Quotient Rule"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Exponent Quotient Rule"
    ]
  },
  {
    "id": "exponent-quotient-rule",
    "name": "Exponent Quotient Rule",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "\\frac{a^m}{a^n}=a^{m-n}",
    "meaning": "Divides same bases by subtracting exponents.",
    "conditions": "a\u22600.",
    "example": "x\u2077/x\u00b2=x\u2075.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Exponent Product Rule"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Exponent Product Rule"
    ]
  },
  {
    "id": "power-of-a-power",
    "name": "Power of a Power",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "(a^m)^n=a^{mn}",
    "meaning": "Raises a power to a power by multiplying exponents.",
    "conditions": "Standard exponent laws.",
    "example": "(x\u00b2)\u00b3=x\u2076.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Exponent Product Rule"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Exponent Product Rule"
    ]
  },
  {
    "id": "power-of-a-product",
    "name": "Power of a Product",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "(ab)^n=a^n b^n",
    "meaning": "Distributes an exponent over multiplication.",
    "conditions": "Standard exponent laws.",
    "example": "(2x)\u00b3=8x\u00b3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power of a Power"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Power of a Power"
    ]
  },
  {
    "id": "power-of-a-quotient",
    "name": "Power of a Quotient",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "\\left(\\frac{a}{b}\\right)^n=\\frac{a^n}{b^n}",
    "meaning": "Distributes an exponent over division.",
    "conditions": "b\u22600.",
    "example": "(x/2)\u00b3=x\u00b3/8.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power of a Product"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Power of a Product"
    ]
  },
  {
    "id": "negative-exponent-rule",
    "name": "Negative Exponent Rule",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "a^{-n}=\\frac{1}{a^n}",
    "meaning": "Rewrites negative exponents as reciprocals.",
    "conditions": "a\u22600.",
    "example": "x\u207b\u00b3=1/x\u00b3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Zero Exponent Rule"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Zero Exponent Rule"
    ]
  },
  {
    "id": "zero-exponent-rule",
    "name": "Zero Exponent Rule",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "a^0=1",
    "meaning": "Any nonzero base to zero power equals one.",
    "conditions": "a\u22600.",
    "example": "7\u2070=1.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Negative Exponent Rule"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Negative Exponent Rule"
    ]
  },
  {
    "id": "fractional-exponent-rule",
    "name": "Fractional Exponent Rule",
    "category": "Algebra",
    "topic": "Exponents",
    "latex": "a^{m/n}=\\sqrt[n]{a^m}",
    "meaning": "Connects rational exponents and radicals.",
    "conditions": "Even roots need valid real domain.",
    "example": "x^{1/2}=\u221ax.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Radical Product Rule"
    ],
    "relatedConcepts": [
      "Powers",
      "Bases",
      "Growth",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Radical Product Rule"
    ]
  },
  {
    "id": "radical-product-rule",
    "name": "Radical Product Rule",
    "category": "Algebra",
    "topic": "Radicals",
    "latex": "\\sqrt{ab}=\\sqrt a\\sqrt b",
    "meaning": "Splits radicals over multiplication.",
    "conditions": "For nonnegative a,b in real numbers.",
    "example": "\u221a(36x\u00b2)=6|x|.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Fractional Exponent Rule"
    ],
    "relatedConcepts": [
      "Roots",
      "Exponents",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Fractional Exponent Rule"
    ]
  },
  {
    "id": "radical-quotient-rule",
    "name": "Radical Quotient Rule",
    "category": "Algebra",
    "topic": "Radicals",
    "latex": "\\sqrt{\\frac{a}{b}}=\\frac{\\sqrt a}{\\sqrt b}",
    "meaning": "Splits radicals over division.",
    "conditions": "a\u22650,b>0.",
    "example": "\u221a(9/4)=3/2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Radical Product Rule"
    ],
    "relatedConcepts": [
      "Roots",
      "Exponents",
      "Simplification",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Radical Product Rule"
    ]
  },
  {
    "id": "log-product-rule",
    "name": "Log Product Rule",
    "category": "Algebra",
    "topic": "Logarithms",
    "latex": "\\log_b(xy)=\\log_bx+\\log_by",
    "meaning": "Turns multiplication inside log into addition.",
    "conditions": "b>0,b\u22601,x,y>0.",
    "example": "log(2x)=log2+logx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Log Quotient Rule"
    ],
    "relatedConcepts": [
      "Inverse Functions",
      "Exponential Form",
      "Domain Restrictions",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Log Quotient Rule"
    ]
  },
  {
    "id": "log-quotient-rule",
    "name": "Log Quotient Rule",
    "category": "Algebra",
    "topic": "Logarithms",
    "latex": "\\log_b\\left(\\frac{x}{y}\\right)=\\log_bx-\\log_by",
    "meaning": "Turns division inside log into subtraction.",
    "conditions": "b>0,b\u22601,x,y>0.",
    "example": "log(x/3)=logx-log3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Log Product Rule"
    ],
    "relatedConcepts": [
      "Inverse Functions",
      "Exponential Form",
      "Domain Restrictions",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Log Product Rule"
    ]
  },
  {
    "id": "log-power-rule",
    "name": "Log Power Rule",
    "category": "Algebra",
    "topic": "Logarithms",
    "latex": "\\log_b(x^r)=r\\log_bx",
    "meaning": "Moves exponent down as coefficient.",
    "conditions": "x>0.",
    "example": "log(x\u00b3)=3logx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Log Product Rule"
    ],
    "relatedConcepts": [
      "Inverse Functions",
      "Exponential Form",
      "Domain Restrictions",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Log Product Rule"
    ]
  },
  {
    "id": "change-of-base",
    "name": "Change of Base",
    "category": "Algebra",
    "topic": "Logarithms",
    "latex": "\\log_bx=\\frac{\\log_ax}{\\log_ab}",
    "meaning": "Converts a logarithm to another base.",
    "conditions": "a,b>0 and not 1; x>0.",
    "example": "log\u20828=log8/log2=3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Log Power Rule"
    ],
    "relatedConcepts": [
      "Inverse Functions",
      "Exponential Form",
      "Domain Restrictions",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Log Power Rule"
    ]
  },
  {
    "id": "natural-log-definition",
    "name": "Natural Log Definition",
    "category": "Algebra",
    "topic": "Logarithms",
    "latex": "\\ln x=\\log_e x",
    "meaning": "Defines natural logarithm.",
    "conditions": "x>0.",
    "example": "ln e=1.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Change of Base"
    ],
    "relatedConcepts": [
      "Inverse Functions",
      "Exponential Form",
      "Domain Restrictions",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Change of Base"
    ]
  },
  {
    "id": "arithmetic-sequence",
    "name": "Arithmetic Sequence",
    "category": "Algebra",
    "topic": "Sequences",
    "latex": "a_n=a_1+(n-1)d",
    "meaning": "Finds nth term of arithmetic sequence.",
    "conditions": "Constant difference d.",
    "example": "3,7,11 gives a\u2099=3+4(n-1).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Arithmetic Series"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Arithmetic Series"
    ]
  },
  {
    "id": "arithmetic-series",
    "name": "Arithmetic Series",
    "category": "Algebra",
    "topic": "Sequences",
    "latex": "S_n=\\frac{n}{2}(a_1+a_n)",
    "meaning": "Sums first n arithmetic terms.",
    "conditions": "Arithmetic sequence.",
    "example": "1+...+100=5050.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Arithmetic Sequence"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Arithmetic Sequence"
    ]
  },
  {
    "id": "geometric-sequence",
    "name": "Geometric Sequence",
    "category": "Algebra",
    "topic": "Sequences",
    "latex": "a_n=a_1r^{n-1}",
    "meaning": "Finds nth term of geometric sequence.",
    "conditions": "Constant ratio r.",
    "example": "2,6,18 gives 2\u00b73\u207f\u207b\u00b9.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Geometric Series"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Geometric Series"
    ]
  },
  {
    "id": "geometric-series",
    "name": "Geometric Series",
    "category": "Algebra",
    "topic": "Sequences",
    "latex": "S_n=a_1\\frac{1-r^n}{1-r}",
    "meaning": "Sums finite geometric sequence.",
    "conditions": "r\u22601.",
    "example": "1+2+4+8=15.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Geometric Sequence"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Geometric Sequence"
    ]
  },
  {
    "id": "infinite-geometric-series",
    "name": "Infinite Geometric Series",
    "category": "Algebra",
    "topic": "Sequences",
    "latex": "S_\\infty=\\frac{a_1}{1-r}",
    "meaning": "Sums infinite geometric series.",
    "conditions": "|r|<1.",
    "example": "1+1/2+1/4+...=2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Geometric Series"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Geometric Series"
    ]
  },
  {
    "id": "absolute-value-definition",
    "name": "Absolute Value Definition",
    "category": "Algebra",
    "topic": "Functions",
    "latex": "|x|=\\begin{cases}x,&x\\ge0\\\\-x,&x<0\\end{cases}",
    "meaning": "Defines distance from zero on number line.",
    "conditions": "All real x.",
    "example": "|-5|=5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Distance Formula"
    ],
    "relatedConcepts": [
      "Inputs and Outputs",
      "Domain and Range",
      "Transformations",
      "Variables",
      "Equations",
      "Algebraic Manipulation",
      "Distance Formula"
    ]
  },
  {
    "id": "pythagorean-theorem",
    "name": "Pythagorean Theorem",
    "category": "Geometry",
    "topic": "Triangles",
    "latex": "a^2+b^2=c^2",
    "meaning": "Relates sides of a right triangle.",
    "conditions": "Only right triangles.",
    "example": "3\u00b2+4\u00b2=5\u00b2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Distance Formula",
      "Law of Cosines"
    ],
    "relatedConcepts": [
      "Right Triangles",
      "Area",
      "Side Lengths",
      "Angle Relationships",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Distance Formula"
    ]
  },
  {
    "id": "triangle-area",
    "name": "Triangle Area",
    "category": "Geometry",
    "topic": "Triangles",
    "latex": "A=\\frac12 bh",
    "meaning": "Finds triangle area from base and height.",
    "conditions": "Height perpendicular to base.",
    "example": "b=10,h=6 gives A=30.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Heron's Formula"
    ],
    "relatedConcepts": [
      "Right Triangles",
      "Area",
      "Side Lengths",
      "Angle Relationships",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Heron's Formula"
    ]
  },
  {
    "id": "heron-s-formula",
    "name": "Heron's Formula",
    "category": "Geometry",
    "topic": "Triangles",
    "latex": "A=\\sqrt{s(s-a)(s-b)(s-c)}",
    "meaning": "Finds triangle area from side lengths.",
    "conditions": "s=(a+b+c)/2.",
    "example": "3,4,5 gives A=6.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Triangle Area"
    ],
    "relatedConcepts": [
      "Right Triangles",
      "Area",
      "Side Lengths",
      "Angle Relationships",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Triangle Area"
    ]
  },
  {
    "id": "equilateral-triangle-area",
    "name": "Equilateral Triangle Area",
    "category": "Geometry",
    "topic": "Triangles",
    "latex": "A=\\frac{\\sqrt3}{4}s^2",
    "meaning": "Finds area of equilateral triangle.",
    "conditions": "All sides equal.",
    "example": "s=2 gives A=\u221a3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Triangle Area"
    ],
    "relatedConcepts": [
      "Right Triangles",
      "Area",
      "Side Lengths",
      "Angle Relationships",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Triangle Area"
    ]
  },
  {
    "id": "30-60-90-triangle",
    "name": "30-60-90 Triangle",
    "category": "Geometry",
    "topic": "Triangles",
    "latex": "x:x\\sqrt3:2x",
    "meaning": "Side ratio for 30-60-90 right triangle.",
    "conditions": "Angles 30\u00b0,60\u00b0,90\u00b0.",
    "example": "Short leg x, hypotenuse 2x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Theorem"
    ],
    "relatedConcepts": [
      "Right Triangles",
      "Area",
      "Side Lengths",
      "Angle Relationships",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Pythagorean Theorem"
    ]
  },
  {
    "id": "45-45-90-triangle",
    "name": "45-45-90 Triangle",
    "category": "Geometry",
    "topic": "Triangles",
    "latex": "x:x:x\\sqrt2",
    "meaning": "Side ratio for isosceles right triangle.",
    "conditions": "Angles 45\u00b0,45\u00b0,90\u00b0.",
    "example": "Legs x, hypotenuse x\u221a2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Theorem"
    ],
    "relatedConcepts": [
      "Right Triangles",
      "Area",
      "Side Lengths",
      "Angle Relationships",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Pythagorean Theorem"
    ]
  },
  {
    "id": "circle-area",
    "name": "Circle Area",
    "category": "Geometry",
    "topic": "Circles",
    "latex": "A=\\pi r^2",
    "meaning": "Finds area inside a circle.",
    "conditions": "r is radius.",
    "example": "r=3 gives 9\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Circumference"
    ],
    "relatedConcepts": [
      "Radius",
      "Diameter",
      "Radians",
      "Central Angles",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Center"
    ]
  },
  {
    "id": "circumference",
    "name": "Circumference",
    "category": "Geometry",
    "topic": "Circles",
    "latex": "C=2\\pi r",
    "meaning": "Finds distance around circle.",
    "conditions": "C=\u03c0d also.",
    "example": "r=5 gives 10\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Circle Area"
    ],
    "relatedConcepts": [
      "Radius",
      "Diameter",
      "Radians",
      "Central Angles",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Circle Area"
    ]
  },
  {
    "id": "arc-length",
    "name": "Arc Length",
    "category": "Geometry",
    "topic": "Circles",
    "latex": "s=r\\theta",
    "meaning": "Finds arc length using radians.",
    "conditions": "\u03b8 in radians.",
    "example": "r=4,\u03b8=\u03c0/2 gives 2\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sector Area"
    ],
    "relatedConcepts": [
      "Radius",
      "Diameter",
      "Radians",
      "Central Angles",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Sector Area"
    ]
  },
  {
    "id": "sector-area",
    "name": "Sector Area",
    "category": "Geometry",
    "topic": "Circles",
    "latex": "A=\\frac12 r^2\\theta",
    "meaning": "Finds area of circular sector.",
    "conditions": "\u03b8 in radians.",
    "example": "r=6,\u03b8=\u03c0/3 gives 6\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Arc Length"
    ],
    "relatedConcepts": [
      "Radius",
      "Diameter",
      "Radians",
      "Central Angles",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Arc Length"
    ]
  },
  {
    "id": "circle-equation",
    "name": "Circle Equation",
    "category": "Geometry",
    "topic": "Coordinate Geometry",
    "latex": "(x-h)^2+(y-k)^2=r^2",
    "meaning": "Equation of circle with center and radius.",
    "conditions": "Center (h,k).",
    "example": "(x-2)\u00b2+(y+1)\u00b2=9.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Distance Formula"
    ],
    "relatedConcepts": [
      "Coordinate Plane",
      "Distance",
      "Midpoint",
      "Graphing",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Radius"
    ]
  },
  {
    "id": "tangent-radius-rule",
    "name": "Tangent Radius Rule",
    "category": "Geometry",
    "topic": "Circles",
    "latex": "r\\perp \\text{tangent}",
    "meaning": "Radius to tangent point is perpendicular to tangent.",
    "conditions": "At point of tangency.",
    "example": "Used in circle geometry.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Circle Equation"
    ],
    "relatedConcepts": [
      "Radius",
      "Diameter",
      "Radians",
      "Central Angles",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Circle Equation"
    ]
  },
  {
    "id": "chord-distance-relation",
    "name": "Chord Distance Relation",
    "category": "Geometry",
    "topic": "Circles",
    "latex": "a^2+d^2=r^2",
    "meaning": "Relates half-chord, distance from center, and radius.",
    "conditions": "Perpendicular from center to chord.",
    "example": "Use right triangle inside circle.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Theorem"
    ],
    "relatedConcepts": [
      "Radius",
      "Diameter",
      "Radians",
      "Central Angles",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Pythagorean Theorem"
    ]
  },
  {
    "id": "polygon-interior-sum",
    "name": "Polygon Interior Sum",
    "category": "Geometry",
    "topic": "Polygons",
    "latex": "S=(n-2)180^\\circ",
    "meaning": "Sum of interior angles of polygon.",
    "conditions": "n\u22653.",
    "example": "Hexagon: 720\u00b0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Regular Polygon Angle"
    ],
    "relatedConcepts": [
      "Interior Angles",
      "Exterior Angles",
      "Regular Shapes",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Regular Polygon Angle"
    ]
  },
  {
    "id": "regular-polygon-angle",
    "name": "Regular Polygon Angle",
    "category": "Geometry",
    "topic": "Polygons",
    "latex": "A_i=\\frac{(n-2)180^\\circ}{n}",
    "meaning": "Each interior angle of regular polygon.",
    "conditions": "Regular polygon.",
    "example": "Regular hexagon: 120\u00b0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Polygon Interior Sum"
    ],
    "relatedConcepts": [
      "Interior Angles",
      "Exterior Angles",
      "Regular Shapes",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Polygon Interior Sum"
    ]
  },
  {
    "id": "exterior-angle-sum",
    "name": "Exterior Angle Sum",
    "category": "Geometry",
    "topic": "Polygons",
    "latex": "S_e=360^\\circ",
    "meaning": "Sum of one exterior angle at each vertex.",
    "conditions": "Convex polygon.",
    "example": "Always 360\u00b0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Polygon Interior Sum"
    ],
    "relatedConcepts": [
      "Interior Angles",
      "Exterior Angles",
      "Regular Shapes",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Polygon Interior Sum"
    ]
  },
  {
    "id": "regular-polygon-area",
    "name": "Regular Polygon Area",
    "category": "Geometry",
    "topic": "Polygons",
    "latex": "A=\\frac12 ap",
    "meaning": "Area of regular polygon using apothem and perimeter.",
    "conditions": "Regular polygon.",
    "example": "a=5,p=40 gives 100.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Polygon Interior Sum"
    ],
    "relatedConcepts": [
      "Interior Angles",
      "Exterior Angles",
      "Regular Shapes",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Polygon Interior Sum"
    ]
  },
  {
    "id": "rectangle-area",
    "name": "Rectangle Area",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "A=lw",
    "meaning": "Area of rectangle.",
    "conditions": "Length and width perpendicular.",
    "example": "4\u00d77=28.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rectangle Perimeter"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Rectangle Perimeter"
    ]
  },
  {
    "id": "rectangle-perimeter",
    "name": "Rectangle Perimeter",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "P=2l+2w",
    "meaning": "Perimeter of rectangle.",
    "conditions": "Side lengths l,w.",
    "example": "4,7 gives 22.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rectangle Area"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Rectangle Area"
    ]
  },
  {
    "id": "square-area",
    "name": "Square Area",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "A=s^2",
    "meaning": "Area of square.",
    "conditions": "All sides equal.",
    "example": "s=5 gives 25.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rectangle Area"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Rectangle Area"
    ]
  },
  {
    "id": "square-diagonal",
    "name": "Square Diagonal",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "d=s\\sqrt2",
    "meaning": "Diagonal of square.",
    "conditions": "Square side s.",
    "example": "s=5 gives 5\u221a2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Theorem"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Pythagorean Theorem"
    ]
  },
  {
    "id": "parallelogram-area",
    "name": "Parallelogram Area",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "A=bh",
    "meaning": "Area of parallelogram.",
    "conditions": "h perpendicular to base.",
    "example": "b=9,h=4 gives 36.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Triangle Area"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Exponential Form",
      "Inverse Functions"
    ]
  },
  {
    "id": "trapezoid-area",
    "name": "Trapezoid Area",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "A=\\frac12(b_1+b_2)h",
    "meaning": "Area of trapezoid.",
    "conditions": "b\u2081,b\u2082 parallel.",
    "example": "4,8,3 gives 18.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Parallelogram Area"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Parallelogram Area"
    ]
  },
  {
    "id": "rhombus-area",
    "name": "Rhombus Area",
    "category": "Geometry",
    "topic": "Quadrilaterals",
    "latex": "A=\\frac12 d_1d_2",
    "meaning": "Area of rhombus using diagonals.",
    "conditions": "Diagonals d\u2081,d\u2082.",
    "example": "d\u2081=6,d\u2082=8 gives 24.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Square Diagonal"
    ],
    "relatedConcepts": [
      "Area",
      "Perimeter",
      "Parallel Sides",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Square Diagonal"
    ]
  },
  {
    "id": "rectangular-prism-volume",
    "name": "Rectangular Prism Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=lwh",
    "meaning": "Volume of rectangular prism.",
    "conditions": "Right prism.",
    "example": "2\u00d73\u00d74=24.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rectangular Prism Surface Area"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Rectangular Prism Surface Area"
    ]
  },
  {
    "id": "rectangular-prism-surface-area",
    "name": "Rectangular Prism Surface Area",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "SA=2lw+2lh+2wh",
    "meaning": "Surface area of rectangular prism.",
    "conditions": "Right prism.",
    "example": "Sum all six faces.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rectangular Prism Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Rectangular Prism Volume"
    ]
  },
  {
    "id": "cube-volume",
    "name": "Cube Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=s^3",
    "meaning": "Volume of cube.",
    "conditions": "All edges equal.",
    "example": "s=3 gives 27.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Square Area"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Square Area"
    ]
  },
  {
    "id": "cube-surface-area",
    "name": "Cube Surface Area",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "SA=6s^2",
    "meaning": "Surface area of cube.",
    "conditions": "All faces squares.",
    "example": "s=3 gives 54.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cube Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Cube Volume"
    ]
  },
  {
    "id": "cylinder-volume",
    "name": "Cylinder Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=\\pi r^2h",
    "meaning": "Volume of cylinder.",
    "conditions": "Circular base.",
    "example": "r=2,h=5 gives 20\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Circle Area"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Circle Area"
    ]
  },
  {
    "id": "cylinder-surface-area",
    "name": "Cylinder Surface Area",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "SA=2\\pi r^2+2\\pi rh",
    "meaning": "Surface area of cylinder.",
    "conditions": "Closed cylinder.",
    "example": "Top+bottom+lateral.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cylinder Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Cylinder Volume"
    ]
  },
  {
    "id": "cone-volume",
    "name": "Cone Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=\\frac13\\pi r^2h",
    "meaning": "Volume of cone.",
    "conditions": "Circular base.",
    "example": "r=3,h=4 gives 12\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cylinder Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Cylinder Volume"
    ]
  },
  {
    "id": "cone-surface-area",
    "name": "Cone Surface Area",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "SA=\\pi r^2+\\pi r\\ell",
    "meaning": "Surface area of cone.",
    "conditions": "\u2113 is slant height.",
    "example": "Base plus lateral area.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cone Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Cone Volume"
    ]
  },
  {
    "id": "sphere-volume",
    "name": "Sphere Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=\\frac43\\pi r^3",
    "meaning": "Volume of sphere.",
    "conditions": "Perfect sphere.",
    "example": "r=3 gives 36\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sphere Surface Area"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Sphere Surface Area"
    ]
  },
  {
    "id": "sphere-surface-area",
    "name": "Sphere Surface Area",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "SA=4\\pi r^2",
    "meaning": "Surface area of sphere.",
    "conditions": "Perfect sphere.",
    "example": "r=5 gives 100\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sphere Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Sphere Volume"
    ]
  },
  {
    "id": "pyramid-volume",
    "name": "Pyramid Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=\\frac13 Bh",
    "meaning": "Volume of pyramid.",
    "conditions": "B is base area.",
    "example": "One-third base\u00d7height.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Prism Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Prism Volume"
    ]
  },
  {
    "id": "prism-volume",
    "name": "Prism Volume",
    "category": "Geometry",
    "topic": "Solids",
    "latex": "V=Bh",
    "meaning": "Volume of prism.",
    "conditions": "B is base area.",
    "example": "Base area times height.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pyramid Volume"
    ],
    "relatedConcepts": [
      "Volume",
      "Surface Area",
      "Cross Sections",
      "Shapes",
      "Measurement",
      "Spatial Reasoning",
      "Pyramid Volume"
    ]
  },
  {
    "id": "sine-ratio",
    "name": "Sine Ratio",
    "category": "Trigonometry",
    "topic": "Right Triangle Trig",
    "latex": "\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}",
    "meaning": "Defines sine in a right triangle.",
    "conditions": "Right triangle.",
    "example": "3/5 for opposite 3, hypotenuse 5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cosine Ratio"
    ],
    "relatedConcepts": [
      "SOH-CAH-TOA",
      "Angle Ratios",
      "Right Triangles",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Cosine Ratio"
    ]
  },
  {
    "id": "cosine-ratio",
    "name": "Cosine Ratio",
    "category": "Trigonometry",
    "topic": "Right Triangle Trig",
    "latex": "\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}",
    "meaning": "Defines cosine in a right triangle.",
    "conditions": "Right triangle.",
    "example": "4/5 for adjacent 4, hypotenuse 5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sine Ratio"
    ],
    "relatedConcepts": [
      "SOH-CAH-TOA",
      "Angle Ratios",
      "Right Triangles",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Sine Ratio"
    ]
  },
  {
    "id": "tangent-ratio",
    "name": "Tangent Ratio",
    "category": "Trigonometry",
    "topic": "Right Triangle Trig",
    "latex": "\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}",
    "meaning": "Defines tangent in a right triangle.",
    "conditions": "Adjacent\u22600.",
    "example": "3/4 for opposite 3, adjacent 4.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sine Ratio"
    ],
    "relatedConcepts": [
      "SOH-CAH-TOA",
      "Angle Ratios",
      "Right Triangles",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Sine Ratio"
    ]
  },
  {
    "id": "cosecant-identity",
    "name": "Cosecant Identity",
    "category": "Trigonometry",
    "topic": "Reciprocal Identities",
    "latex": "\\csc\\theta=\\frac1{\\sin\\theta}",
    "meaning": "Reciprocal of sine.",
    "conditions": "sin\u03b8\u22600.",
    "example": "If sin\u03b8=3/5, csc\u03b8=5/3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sine Ratio"
    ],
    "relatedConcepts": [
      "Trig Reciprocals",
      "Trig Simplification",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Sine Ratio"
    ]
  },
  {
    "id": "secant-identity",
    "name": "Secant Identity",
    "category": "Trigonometry",
    "topic": "Reciprocal Identities",
    "latex": "\\sec\\theta=\\frac1{\\cos\\theta}",
    "meaning": "Reciprocal of cosine.",
    "conditions": "cos\u03b8\u22600.",
    "example": "If cos\u03b8=4/5, sec\u03b8=5/4.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cosine Ratio"
    ],
    "relatedConcepts": [
      "Trig Reciprocals",
      "Trig Simplification",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Cosine Ratio"
    ]
  },
  {
    "id": "cotangent-identity",
    "name": "Cotangent Identity",
    "category": "Trigonometry",
    "topic": "Reciprocal Identities",
    "latex": "\\cot\\theta=\\frac1{\\tan\\theta}=\\frac{\\cos\\theta}{\\sin\\theta}",
    "meaning": "Reciprocal of tangent.",
    "conditions": "sin\u03b8\u22600.",
    "example": "If tan\u03b8=3/4, cot\u03b8=4/3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Tangent Ratio"
    ],
    "relatedConcepts": [
      "Trig Reciprocals",
      "Trig Simplification",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Tangent Ratio"
    ]
  },
  {
    "id": "pythagorean-identity",
    "name": "Pythagorean Identity",
    "category": "Trigonometry",
    "topic": "Identities",
    "latex": "\\sin^2\\theta+\\cos^2\\theta=1",
    "meaning": "Core identity linking sine and cosine.",
    "conditions": "All real \u03b8.",
    "example": "(3/5)\u00b2+(4/5)\u00b2=1.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Tangent Identity"
    ],
    "relatedConcepts": [
      "Trig Simplification",
      "Equivalent Expressions",
      "Unit Circle",
      "Angles",
      "Triangles",
      "Tangent Identity"
    ]
  },
  {
    "id": "tangent-identity",
    "name": "Tangent Identity",
    "category": "Trigonometry",
    "topic": "Identities",
    "latex": "\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}",
    "meaning": "Defines tangent via sine and cosine.",
    "conditions": "cos\u03b8\u22600.",
    "example": "tan\u03b8=(3/5)/(4/5).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Identity"
    ],
    "relatedConcepts": [
      "Trig Simplification",
      "Equivalent Expressions",
      "Unit Circle",
      "Angles",
      "Triangles",
      "Pythagorean Identity"
    ]
  },
  {
    "id": "secant-pythagorean-identity",
    "name": "Secant Pythagorean Identity",
    "category": "Trigonometry",
    "topic": "Identities",
    "latex": "1+\\tan^2\\theta=\\sec^2\\theta",
    "meaning": "Pythagorean trig identity.",
    "conditions": "cos\u03b8\u22600.",
    "example": "Used in simplification.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Identity"
    ],
    "relatedConcepts": [
      "Trig Simplification",
      "Equivalent Expressions",
      "Unit Circle",
      "Angles",
      "Triangles",
      "Pythagorean Identity"
    ]
  },
  {
    "id": "cosecant-pythagorean-identity",
    "name": "Cosecant Pythagorean Identity",
    "category": "Trigonometry",
    "topic": "Identities",
    "latex": "1+\\cot^2\\theta=\\csc^2\\theta",
    "meaning": "Pythagorean trig identity.",
    "conditions": "sin\u03b8\u22600.",
    "example": "Used in simplification.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Identity"
    ],
    "relatedConcepts": [
      "Trig Simplification",
      "Equivalent Expressions",
      "Unit Circle",
      "Angles",
      "Triangles",
      "Pythagorean Identity"
    ]
  },
  {
    "id": "law-of-sines",
    "name": "Law of Sines",
    "category": "Trigonometry",
    "topic": "Triangle Laws",
    "latex": "\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}",
    "meaning": "Relates sides and opposite angles.",
    "conditions": "Any triangle; watch SSA ambiguity.",
    "example": "Use known angle-side pair.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Law of Cosines"
    ],
    "relatedConcepts": [
      "Non-Right Triangles",
      "Angle-Side Relationships",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Law of Cosines"
    ]
  },
  {
    "id": "law-of-cosines",
    "name": "Law of Cosines",
    "category": "Trigonometry",
    "topic": "Triangle Laws",
    "latex": "c^2=a^2+b^2-2ab\\cos C",
    "meaning": "Generalizes Pythagorean theorem.",
    "conditions": "Any triangle.",
    "example": "If C=90\u00b0, c\u00b2=a\u00b2+b\u00b2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Law of Sines"
    ],
    "relatedConcepts": [
      "Non-Right Triangles",
      "Angle-Side Relationships",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Law of Sines"
    ]
  },
  {
    "id": "triangle-area-with-sine",
    "name": "Triangle Area with Sine",
    "category": "Trigonometry",
    "topic": "Triangle Laws",
    "latex": "A=\\frac12 ab\\sin C",
    "meaning": "Area using two sides and included angle.",
    "conditions": "C included between a,b.",
    "example": "Useful in non-right triangles.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Law of Cosines"
    ],
    "relatedConcepts": [
      "Non-Right Triangles",
      "Angle-Side Relationships",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Law of Cosines"
    ]
  },
  {
    "id": "sine-sum",
    "name": "Sine Sum",
    "category": "Trigonometry",
    "topic": "Angle Sum and Difference",
    "latex": "\\sin(a+b)=\\sin a\\cos b+\\cos a\\sin b",
    "meaning": "Sine of angle sum.",
    "conditions": "Angles in same units.",
    "example": "sin75 from 45+30.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cosine Sum"
    ],
    "relatedConcepts": [
      "Exact Values",
      "Angle Identities",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Cosine Sum"
    ]
  },
  {
    "id": "sine-difference",
    "name": "Sine Difference",
    "category": "Trigonometry",
    "topic": "Angle Sum and Difference",
    "latex": "\\sin(a-b)=\\sin a\\cos b-\\cos a\\sin b",
    "meaning": "Sine of angle difference.",
    "conditions": "Angles in same units.",
    "example": "sin15 from 45-30.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sine Sum"
    ],
    "relatedConcepts": [
      "Exact Values",
      "Angle Identities",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Sine Sum"
    ]
  },
  {
    "id": "cosine-sum",
    "name": "Cosine Sum",
    "category": "Trigonometry",
    "topic": "Angle Sum and Difference",
    "latex": "\\cos(a+b)=\\cos a\\cos b-\\sin a\\sin b",
    "meaning": "Cosine of angle sum.",
    "conditions": "Angles in same units.",
    "example": "cos75 from 45+30.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sine Sum"
    ],
    "relatedConcepts": [
      "Exact Values",
      "Angle Identities",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Sine Sum"
    ]
  },
  {
    "id": "cosine-difference",
    "name": "Cosine Difference",
    "category": "Trigonometry",
    "topic": "Angle Sum and Difference",
    "latex": "\\cos(a-b)=\\cos a\\cos b+\\sin a\\sin b",
    "meaning": "Cosine of angle difference.",
    "conditions": "Angles in same units.",
    "example": "cos15 from 45-30.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cosine Sum"
    ],
    "relatedConcepts": [
      "Exact Values",
      "Angle Identities",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Cosine Sum"
    ]
  },
  {
    "id": "tangent-sum",
    "name": "Tangent Sum",
    "category": "Trigonometry",
    "topic": "Angle Sum and Difference",
    "latex": "\\tan(a+b)=\\frac{\\tan a+\\tan b}{1-\\tan a\\tan b}",
    "meaning": "Tangent of angle sum.",
    "conditions": "Denominator\u22600.",
    "example": "tan75.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Tangent Difference"
    ],
    "relatedConcepts": [
      "Exact Values",
      "Angle Identities",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Tangent Difference"
    ]
  },
  {
    "id": "tangent-difference",
    "name": "Tangent Difference",
    "category": "Trigonometry",
    "topic": "Angle Sum and Difference",
    "latex": "\\tan(a-b)=\\frac{\\tan a-\\tan b}{1+\\tan a\\tan b}",
    "meaning": "Tangent of angle difference.",
    "conditions": "Denominator\u22600.",
    "example": "tan15.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Tangent Sum"
    ],
    "relatedConcepts": [
      "Exact Values",
      "Angle Identities",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Tangent Sum"
    ]
  },
  {
    "id": "double-angle-sine",
    "name": "Double Angle Sine",
    "category": "Trigonometry",
    "topic": "Double Angle",
    "latex": "\\sin(2\\theta)=2\\sin\\theta\\cos\\theta",
    "meaning": "Sine of double angle.",
    "conditions": "All real \u03b8.",
    "example": "sin60=2sin30cos30.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Double Angle Cosine"
    ],
    "relatedConcepts": [
      "Trig Identities",
      "Angle Transformations",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Double Angle Cosine"
    ]
  },
  {
    "id": "double-angle-cosine",
    "name": "Double Angle Cosine",
    "category": "Trigonometry",
    "topic": "Double Angle",
    "latex": "\\cos(2\\theta)=\\cos^2\\theta-\\sin^2\\theta",
    "meaning": "Cosine of double angle.",
    "conditions": "All real \u03b8.",
    "example": "Also 1-2sin\u00b2\u03b8.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Double Angle Sine"
    ],
    "relatedConcepts": [
      "Trig Identities",
      "Angle Transformations",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Double Angle Sine"
    ]
  },
  {
    "id": "double-angle-tangent",
    "name": "Double Angle Tangent",
    "category": "Trigonometry",
    "topic": "Double Angle",
    "latex": "\\tan(2\\theta)=\\frac{2\\tan\\theta}{1-\\tan^2\\theta}",
    "meaning": "Tangent of double angle.",
    "conditions": "Denominator\u22600.",
    "example": "Used for exact values.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Double Angle Sine"
    ],
    "relatedConcepts": [
      "Trig Identities",
      "Angle Transformations",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Double Angle Sine"
    ]
  },
  {
    "id": "half-angle-sine",
    "name": "Half Angle Sine",
    "category": "Trigonometry",
    "topic": "Half Angle",
    "latex": "\\sin^2\\frac{\\theta}{2}=\\frac{1-\\cos\\theta}{2}",
    "meaning": "Half-angle identity for sine.",
    "conditions": "Choose sign by quadrant if square-rooted.",
    "example": "Used in exact values.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Half Angle Cosine"
    ],
    "relatedConcepts": [
      "Trig Identities",
      "Exact Values",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Half Angle Cosine"
    ]
  },
  {
    "id": "half-angle-cosine",
    "name": "Half Angle Cosine",
    "category": "Trigonometry",
    "topic": "Half Angle",
    "latex": "\\cos^2\\frac{\\theta}{2}=\\frac{1+\\cos\\theta}{2}",
    "meaning": "Half-angle identity for cosine.",
    "conditions": "Choose sign by quadrant if square-rooted.",
    "example": "Used in exact values.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Half Angle Sine"
    ],
    "relatedConcepts": [
      "Trig Identities",
      "Exact Values",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Half Angle Sine"
    ]
  },
  {
    "id": "radians-to-degrees",
    "name": "Radians to Degrees",
    "category": "Trigonometry",
    "topic": "Angle Measure",
    "latex": "\\text{degrees}=\\text{radians}\\cdot\\frac{180}{\\pi}",
    "meaning": "Converts radians to degrees.",
    "conditions": "\u03c0 rad =180\u00b0.",
    "example": "\u03c0/3=60\u00b0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Degrees to Radians"
    ],
    "relatedConcepts": [
      "Radians",
      "Degrees",
      "Unit Circle",
      "Angles",
      "Triangles",
      "Degrees to Radians"
    ]
  },
  {
    "id": "degrees-to-radians",
    "name": "Degrees to Radians",
    "category": "Trigonometry",
    "topic": "Angle Measure",
    "latex": "\\text{radians}=\\text{degrees}\\cdot\\frac{\\pi}{180}",
    "meaning": "Converts degrees to radians.",
    "conditions": "180\u00b0=\u03c0 rad.",
    "example": "60\u00b0=\u03c0/3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Radians to Degrees"
    ],
    "relatedConcepts": [
      "Radians",
      "Degrees",
      "Unit Circle",
      "Angles",
      "Triangles",
      "Radians to Degrees"
    ]
  },
  {
    "id": "unit-circle-equation",
    "name": "Unit Circle Equation",
    "category": "Trigonometry",
    "topic": "Unit Circle",
    "latex": "x^2+y^2=1",
    "meaning": "Equation of the unit circle.",
    "conditions": "Radius 1.",
    "example": "(cos\u03b8,sin\u03b8) lies on it.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Pythagorean Identity"
    ],
    "relatedConcepts": [
      "Radians",
      "Coordinates",
      "Trig Values",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Radius",
      "Center"
    ]
  },
  {
    "id": "reference-angle",
    "name": "Reference Angle",
    "category": "Trigonometry",
    "topic": "Unit Circle",
    "latex": "\\theta_r=\\text{acute angle to x-axis}",
    "meaning": "Defines a reference angle.",
    "conditions": "Depends on quadrant.",
    "example": "Used to evaluate trig values.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Unit Circle Equation"
    ],
    "relatedConcepts": [
      "Radians",
      "Coordinates",
      "Trig Values",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Unit Circle Equation"
    ]
  },
  {
    "id": "period-of-sine-and-cosine",
    "name": "Period of Sine and Cosine",
    "category": "Trigonometry",
    "topic": "Graphs",
    "latex": "T=2\\pi",
    "meaning": "Basic period of sine and cosine.",
    "conditions": "For sin x, cos x.",
    "example": "Repeats every 2\u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Period of Tangent"
    ],
    "relatedConcepts": [
      "Amplitude",
      "Period",
      "Transformations",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Period of Tangent"
    ]
  },
  {
    "id": "period-of-tangent",
    "name": "Period of Tangent",
    "category": "Trigonometry",
    "topic": "Graphs",
    "latex": "T=\\pi",
    "meaning": "Basic period of tangent.",
    "conditions": "For tan x.",
    "example": "Repeats every \u03c0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Period of Sine and Cosine"
    ],
    "relatedConcepts": [
      "Amplitude",
      "Period",
      "Transformations",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Period of Sine and Cosine"
    ]
  },
  {
    "id": "amplitude",
    "name": "Amplitude",
    "category": "Trigonometry",
    "topic": "Graphs",
    "latex": "A=|a|\\quad\\text{for }y=a\\sin(bx+c)+d",
    "meaning": "Vertical stretch of sine/cosine graph.",
    "conditions": "For sinusoidal functions.",
    "example": "y=3sinx has amplitude 3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Period of Sine and Cosine"
    ],
    "relatedConcepts": [
      "Amplitude",
      "Period",
      "Transformations",
      "Angles",
      "Triangles",
      "Unit Circle",
      "Period of Sine and Cosine"
    ]
  },
  {
    "id": "function-composition",
    "name": "Function Composition",
    "category": "Precalculus",
    "topic": "Functions",
    "latex": "(f\\circ g)(x)=f(g(x))",
    "meaning": "Applies g first, then f.",
    "conditions": "g(x) in domain of f.",
    "example": "If f=x\u00b2,g=x+1, f(g)=(x+1)\u00b2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Inverse Function Property"
    ],
    "relatedConcepts": [
      "Inputs and Outputs",
      "Domain and Range",
      "Transformations",
      "Functions",
      "Advanced Algebra",
      "Inverse Function Property"
    ]
  },
  {
    "id": "inverse-function-property",
    "name": "Inverse Function Property",
    "category": "Precalculus",
    "topic": "Functions",
    "latex": "f(f^{-1}(x))=x",
    "meaning": "An inverse reverses the original function.",
    "conditions": "Function one-to-one.",
    "example": "f=x+3 has inverse x-3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Function Composition"
    ],
    "relatedConcepts": [
      "Inputs and Outputs",
      "Domain and Range",
      "Transformations",
      "Functions",
      "Advanced Algebra",
      "Function Composition"
    ]
  },
  {
    "id": "average-rate-of-change",
    "name": "Average Rate of Change",
    "category": "Precalculus",
    "topic": "Functions",
    "latex": "\\frac{f(b)-f(a)}{b-a}",
    "meaning": "Average change over interval [a,b].",
    "conditions": "a\u2260b.",
    "example": "Secant slope.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Slope Formula"
    ],
    "relatedConcepts": [
      "Inputs and Outputs",
      "Domain and Range",
      "Transformations",
      "Functions",
      "Advanced Algebra",
      "Slope Formula"
    ]
  },
  {
    "id": "transformation-form",
    "name": "Transformation Form",
    "category": "Precalculus",
    "topic": "Functions",
    "latex": "y=a f(b(x-h))+k",
    "meaning": "General function transformation form.",
    "conditions": "Depends on parent function.",
    "example": "Shifts, stretches, reflects.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Function Composition"
    ],
    "relatedConcepts": [
      "Inputs and Outputs",
      "Domain and Range",
      "Transformations",
      "Functions",
      "Advanced Algebra",
      "Function Composition"
    ]
  },
  {
    "id": "circle-conic",
    "name": "Circle Conic",
    "category": "Precalculus",
    "topic": "Conics",
    "latex": "(x-h)^2+(y-k)^2=r^2",
    "meaning": "Standard circle equation.",
    "conditions": "Center (h,k).",
    "example": "Radius r.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Circle Equation"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Ellipses",
      "Hyperbolas",
      "Focus and Directrix",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Radius"
    ]
  },
  {
    "id": "ellipse-equation",
    "name": "Ellipse Equation",
    "category": "Precalculus",
    "topic": "Conics",
    "latex": "\\frac{(x-h)^2}{a^2}+\\frac{(y-k)^2}{b^2}=1",
    "meaning": "Standard ellipse equation.",
    "conditions": "Axes aligned.",
    "example": "x\u00b2/9+y\u00b2/4=1.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Circle Conic"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Ellipses",
      "Hyperbolas",
      "Focus and Directrix",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Circle Conic"
    ]
  },
  {
    "id": "hyperbola-equation",
    "name": "Hyperbola Equation",
    "category": "Precalculus",
    "topic": "Conics",
    "latex": "\\frac{(x-h)^2}{a^2}-\\frac{(y-k)^2}{b^2}=1",
    "meaning": "Horizontal hyperbola standard form.",
    "conditions": "Axes aligned.",
    "example": "x\u00b2/4-y\u00b2/9=1.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Ellipse Equation"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Ellipses",
      "Hyperbolas",
      "Focus and Directrix",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Ellipse Equation"
    ]
  },
  {
    "id": "parabola-equation-vertical",
    "name": "Parabola Equation Vertical",
    "category": "Precalculus",
    "topic": "Conics",
    "latex": "(x-h)^2=4p(y-k)",
    "meaning": "Vertical parabola conic form.",
    "conditions": "p focal distance.",
    "example": "x\u00b2=4y.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Vertex Form"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Ellipses",
      "Hyperbolas",
      "Focus and Directrix",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Vertex"
    ]
  },
  {
    "id": "parabola-equation-horizontal",
    "name": "Parabola Equation Horizontal",
    "category": "Precalculus",
    "topic": "Conics",
    "latex": "(y-k)^2=4p(x-h)",
    "meaning": "Horizontal parabola conic form.",
    "conditions": "p focal distance.",
    "example": "y\u00b2=4x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Parabola Equation Vertical"
    ],
    "relatedConcepts": [
      "Parabolas",
      "Ellipses",
      "Hyperbolas",
      "Focus and Directrix",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Vertex"
    ]
  },
  {
    "id": "binomial-theorem",
    "name": "Binomial Theorem",
    "category": "Precalculus",
    "topic": "Combinatorics",
    "latex": "(a+b)^n=\\sum_{k=0}^{n}\\binom{n}{k}a^{n-k}b^k",
    "meaning": "Expands binomial powers.",
    "conditions": "n nonnegative integer.",
    "example": "(x+1)\u00b3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Combination Formula"
    ],
    "relatedConcepts": [
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Combination Formula"
    ]
  },
  {
    "id": "combination-formula",
    "name": "Combination Formula",
    "category": "Precalculus",
    "topic": "Combinatorics",
    "latex": "\\binom nr=\\frac{n!}{r!(n-r)!}",
    "meaning": "Counts selections without order.",
    "conditions": "0\u2264r\u2264n.",
    "example": "Choose 2 from 5 =10.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Binomial Theorem"
    ],
    "relatedConcepts": [
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Binomial Theorem"
    ]
  },
  {
    "id": "permutation-formula",
    "name": "Permutation Formula",
    "category": "Precalculus",
    "topic": "Combinatorics",
    "latex": "P(n,r)=\\frac{n!}{(n-r)!}",
    "meaning": "Counts arrangements with order.",
    "conditions": "0\u2264r\u2264n.",
    "example": "Arrange 2 from 5=20.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Combination Formula"
    ],
    "relatedConcepts": [
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Combination Formula"
    ]
  },
  {
    "id": "complex-modulus",
    "name": "Complex Modulus",
    "category": "Precalculus",
    "topic": "Complex Numbers",
    "latex": "|a+bi|=\\sqrt{a^2+b^2}",
    "meaning": "Distance of complex number from origin.",
    "conditions": "a,b real.",
    "example": "|3+4i|=5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Distance Formula"
    ],
    "relatedConcepts": [
      "Real Part",
      "Imaginary Part",
      "Complex Plane",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Distance Formula"
    ]
  },
  {
    "id": "complex-conjugate",
    "name": "Complex Conjugate",
    "category": "Precalculus",
    "topic": "Complex Numbers",
    "latex": "\\overline{a+bi}=a-bi",
    "meaning": "Reflects complex number across real axis.",
    "conditions": "a,b real.",
    "example": "Conjugate of 2+3i is 2-3i.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Complex Modulus"
    ],
    "relatedConcepts": [
      "Real Part",
      "Imaginary Part",
      "Complex Plane",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Complex Modulus"
    ]
  },
  {
    "id": "euler-formula",
    "name": "Euler Formula",
    "category": "Precalculus",
    "topic": "Complex Numbers",
    "latex": "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
    "meaning": "Connects exponential and trig functions.",
    "conditions": "\u03b8 in radians.",
    "example": "e^{i\u03c0}+1=0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Unit Circle Equation"
    ],
    "relatedConcepts": [
      "Real Part",
      "Imaginary Part",
      "Complex Plane",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Unit Circle Equation"
    ]
  },
  {
    "id": "polar-to-rectangular",
    "name": "Polar to Rectangular",
    "category": "Precalculus",
    "topic": "Polar",
    "latex": "x=r\\cos\\theta,\\quad y=r\\sin\\theta",
    "meaning": "Converts polar coordinates to rectangular.",
    "conditions": "\u03b8 from positive x-axis.",
    "example": "r=2,\u03b8=0 gives (2,0).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rectangular to Polar"
    ],
    "relatedConcepts": [
      "Polar Coordinates",
      "Radians",
      "Coordinate Conversion",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Rectangular to Polar"
    ]
  },
  {
    "id": "rectangular-to-polar",
    "name": "Rectangular to Polar",
    "category": "Precalculus",
    "topic": "Polar",
    "latex": "r=\\sqrt{x^2+y^2},\\quad \\theta=\\tan^{-1}\\frac{y}{x}",
    "meaning": "Converts rectangular coordinates to polar.",
    "conditions": "Adjust \u03b8 by quadrant.",
    "example": "(1,1) gives r=\u221a2, \u03b8=\u03c0/4.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Polar to Rectangular"
    ],
    "relatedConcepts": [
      "Polar Coordinates",
      "Radians",
      "Coordinate Conversion",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Polar to Rectangular"
    ]
  },
  {
    "id": "polar-curve-area",
    "name": "Polar Curve Area",
    "category": "Precalculus",
    "topic": "Polar",
    "latex": "A=\\frac12\\int_{\\alpha}^{\\beta}r^2\\,d\\theta",
    "meaning": "Area enclosed by polar curve.",
    "conditions": "Calculus-based polar formula.",
    "example": "Used for rose curves.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sector Area"
    ],
    "relatedConcepts": [
      "Polar Coordinates",
      "Radians",
      "Coordinate Conversion",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Sector Area"
    ]
  },
  {
    "id": "parametric-slope",
    "name": "Parametric Slope",
    "category": "Precalculus",
    "topic": "Parametric",
    "latex": "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
    "meaning": "Slope of a parametric curve.",
    "conditions": "dx/dt\u22600.",
    "example": "Used for x(t),y(t).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Average Rate of Change"
    ],
    "relatedConcepts": [
      "Parameter",
      "Curve Motion",
      "Slope",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Average Rate of Change"
    ]
  },
  {
    "id": "partial-fractions-form",
    "name": "Partial Fractions Form",
    "category": "Precalculus",
    "topic": "Rational Functions",
    "latex": "\\frac{P(x)}{Q(x)}=\\sum \\frac{A}{x-r}+\\cdots",
    "meaning": "Decomposes rational expressions.",
    "conditions": "After factoring denominator.",
    "example": "Used before integration.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Rational Function Asymptote"
    ],
    "relatedConcepts": [
      "Asymptotes",
      "Factors",
      "Domain Restrictions",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Rational Function Asymptote"
    ]
  },
  {
    "id": "rational-function-asymptote",
    "name": "Rational Function Asymptote",
    "category": "Precalculus",
    "topic": "Rational Functions",
    "latex": "x=a\\quad\\text{where denominator}=0",
    "meaning": "Vertical asymptote idea.",
    "conditions": "After cancellation check.",
    "example": "Denominator zero creates asymptote.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Partial Fractions Form"
    ],
    "relatedConcepts": [
      "Asymptotes",
      "Factors",
      "Domain Restrictions",
      "Functions",
      "Transformations",
      "Advanced Algebra",
      "Partial Fractions Form"
    ]
  },
  {
    "id": "limit-definition-of-derivative",
    "name": "Limit Definition of Derivative",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
    "meaning": "Defines instantaneous rate of change.",
    "conditions": "Limit exists.",
    "example": "Derivative of x\u00b2 becomes 2x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line",
      "Power Rule"
    ]
  },
  {
    "id": "power-rule",
    "name": "Power Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\frac{d}{dx}x^n=nx^{n-1}",
    "meaning": "Differentiates powers of x.",
    "conditions": "Where derivative exists.",
    "example": "d/dx x\u2075=5x\u2074.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Limit Definition of Derivative"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Limit Definition of Derivative"
    ]
  },
  {
    "id": "constant-rule",
    "name": "Constant Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\frac{d}{dx}c=0",
    "meaning": "Derivative of a constant is zero.",
    "conditions": "c constant.",
    "example": "d/dx 7=0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Power Rule"
    ]
  },
  {
    "id": "constant-multiple-rule",
    "name": "Constant Multiple Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\frac{d}{dx}[cf(x)]=cf'(x)",
    "meaning": "Pulls constants out of derivatives.",
    "conditions": "c constant.",
    "example": "d/dx 3x\u00b2=6x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Power Rule"
    ]
  },
  {
    "id": "sum-rule",
    "name": "Sum Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\frac{d}{dx}[f+g]=f'+g'",
    "meaning": "Differentiates sums term-by-term.",
    "conditions": "Differentiable functions.",
    "example": "d/dx[x\u00b2+sinx].",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Power Rule"
    ]
  },
  {
    "id": "product-rule",
    "name": "Product Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "(fg)'=f'g+fg'",
    "meaning": "Differentiates product of functions.",
    "conditions": "f,g differentiable.",
    "example": "d/dx[x\u00b2sinx].",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Quotient Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Quotient Rule"
    ]
  },
  {
    "id": "quotient-rule",
    "name": "Quotient Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2}",
    "meaning": "Differentiates quotient of functions.",
    "conditions": "g\u22600.",
    "example": "Use for x/sinx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Product Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Product Rule"
    ]
  },
  {
    "id": "chain-rule",
    "name": "Chain Rule",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\frac{d}{dx}f(g(x))=f'(g(x))g'(x)",
    "meaning": "Differentiates composite functions.",
    "conditions": "Both differentiable.",
    "example": "d/dx sin(x\u00b2)=2xcos(x\u00b2).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Function Composition"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Function Composition"
    ]
  },
  {
    "id": "derivative-of-sine",
    "name": "Derivative of Sine",
    "category": "Calculus",
    "topic": "Trig Derivatives",
    "latex": "\\frac{d}{dx}\\sin x=\\cos x",
    "meaning": "Derivative of sine.",
    "conditions": "x radians.",
    "example": "d/dx 3sinx=3cosx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Cosine"
    ],
    "relatedConcepts": [
      "Radians",
      "Chain Rule",
      "Trig Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-cosine",
    "name": "Derivative of Cosine",
    "category": "Calculus",
    "topic": "Trig Derivatives",
    "latex": "\\frac{d}{dx}\\cos x=-\\sin x",
    "meaning": "Derivative of cosine.",
    "conditions": "x radians.",
    "example": "d/dx cosx=-sinx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Sine"
    ],
    "relatedConcepts": [
      "Radians",
      "Chain Rule",
      "Trig Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-tangent",
    "name": "Derivative of Tangent",
    "category": "Calculus",
    "topic": "Trig Derivatives",
    "latex": "\\frac{d}{dx}\\tan x=\\sec^2x",
    "meaning": "Derivative of tangent.",
    "conditions": "cosx\u22600.",
    "example": "d/dx tanx=sec\u00b2x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Secant"
    ],
    "relatedConcepts": [
      "Radians",
      "Chain Rule",
      "Trig Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-cotangent",
    "name": "Derivative of Cotangent",
    "category": "Calculus",
    "topic": "Trig Derivatives",
    "latex": "\\frac{d}{dx}\\cot x=-\\csc^2x",
    "meaning": "Derivative of cotangent.",
    "conditions": "sinx\u22600.",
    "example": "d/dx cotx=-csc\u00b2x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Tangent"
    ],
    "relatedConcepts": [
      "Radians",
      "Chain Rule",
      "Trig Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-secant",
    "name": "Derivative of Secant",
    "category": "Calculus",
    "topic": "Trig Derivatives",
    "latex": "\\frac{d}{dx}\\sec x=\\sec x\\tan x",
    "meaning": "Derivative of secant.",
    "conditions": "cosx\u22600.",
    "example": "Used in trig calculus.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Tangent"
    ],
    "relatedConcepts": [
      "Radians",
      "Chain Rule",
      "Trig Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-cosecant",
    "name": "Derivative of Cosecant",
    "category": "Calculus",
    "topic": "Trig Derivatives",
    "latex": "\\frac{d}{dx}\\csc x=-\\csc x\\cot x",
    "meaning": "Derivative of cosecant.",
    "conditions": "sinx\u22600.",
    "example": "Used in trig calculus.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Cotangent"
    ],
    "relatedConcepts": [
      "Radians",
      "Chain Rule",
      "Trig Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-exponential",
    "name": "Derivative of Exponential",
    "category": "Calculus",
    "topic": "Exponential and Log Derivatives",
    "latex": "\\frac{d}{dx}e^x=e^x",
    "meaning": "Derivative of natural exponential.",
    "conditions": "All real x.",
    "example": "e\u02e3 stays e\u02e3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Natural Log"
    ],
    "relatedConcepts": [
      "Growth",
      "Natural Log",
      "Inverse Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-general-exponential",
    "name": "Derivative of General Exponential",
    "category": "Calculus",
    "topic": "Exponential and Log Derivatives",
    "latex": "\\frac{d}{dx}a^x=a^x\\ln a",
    "meaning": "Derivative of exponential base a.",
    "conditions": "a>0.",
    "example": "d/dx 2\u02e3=2\u02e3ln2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Exponential"
    ],
    "relatedConcepts": [
      "Growth",
      "Natural Log",
      "Inverse Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-natural-log",
    "name": "Derivative of Natural Log",
    "category": "Calculus",
    "topic": "Exponential and Log Derivatives",
    "latex": "\\frac{d}{dx}\\ln x=\\frac1x",
    "meaning": "Derivative of natural logarithm.",
    "conditions": "x>0.",
    "example": "d/dx ln(5x)=1/x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Natural Log Integral"
    ],
    "relatedConcepts": [
      "Growth",
      "Natural Log",
      "Inverse Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "derivative-of-log-base-a",
    "name": "Derivative of Log Base a",
    "category": "Calculus",
    "topic": "Exponential and Log Derivatives",
    "latex": "\\frac{d}{dx}\\log_a x=\\frac{1}{x\\ln a}",
    "meaning": "Derivative of logarithm base a.",
    "conditions": "a>0,a\u22601,x>0.",
    "example": "d/dx log\u2082x=1/(xln2).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Natural Log"
    ],
    "relatedConcepts": [
      "Growth",
      "Natural Log",
      "Inverse Functions",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "implicit-differentiation",
    "name": "Implicit Differentiation",
    "category": "Calculus",
    "topic": "Derivatives",
    "latex": "\\frac{d}{dx}y^n=ny^{n-1}\\frac{dy}{dx}",
    "meaning": "Differentiates y as a function of x.",
    "conditions": "y depends on x.",
    "example": "Used in circles/implicit curves.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Chain Rule"
    ],
    "relatedConcepts": [
      "Rate of Change",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Chain Rule"
    ]
  },
  {
    "id": "linear-approximation",
    "name": "Linear Approximation",
    "category": "Calculus",
    "topic": "Applications",
    "latex": "L(x)=f(a)+f'(a)(x-a)",
    "meaning": "Approximates function near a point.",
    "conditions": "f differentiable near a.",
    "example": "Tangent line approximation.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Tangent Line"
    ],
    "relatedConcepts": [
      "Approximation",
      "Optimization",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Derivative of Tangent Line"
    ]
  },
  {
    "id": "derivative-of-tangent-line",
    "name": "Derivative of Tangent Line",
    "category": "Calculus",
    "topic": "Applications",
    "latex": "y-f(a)=f'(a)(x-a)",
    "meaning": "Equation of tangent line at x=a.",
    "conditions": "f differentiable at a.",
    "example": "Tangent slope is f'(a).",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Point-Slope Form"
    ],
    "relatedConcepts": [
      "Approximation",
      "Optimization",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Instantaneous Rate of Change",
      "Tangent Line"
    ]
  },
  {
    "id": "newton-s-method",
    "name": "Newton's Method",
    "category": "Calculus",
    "topic": "Applications",
    "latex": "x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}",
    "meaning": "Approximates roots iteratively.",
    "conditions": "f' not zero near guess.",
    "example": "Root-finding method.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Tangent Line"
    ],
    "relatedConcepts": [
      "Approximation",
      "Optimization",
      "Tangent Lines",
      "Limits",
      "Change",
      "Accumulation",
      "Derivative of Tangent Line"
    ]
  },
  {
    "id": "fundamental-theorem-of-calculus",
    "name": "Fundamental Theorem of Calculus",
    "category": "Calculus",
    "topic": "Integrals",
    "latex": "\\int_a^b f(x)\\,dx=F(b)-F(a)",
    "meaning": "Evaluates definite integrals using antiderivatives.",
    "conditions": "F'=f.",
    "example": "\u222b\u2080\u00b22x dx=4.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Antiderivative Power Rule"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Area Under Curve",
      "Accumulation",
      "Limits",
      "Change",
      "Antiderivative Power Rule"
    ]
  },
  {
    "id": "antiderivative-power-rule",
    "name": "Antiderivative Power Rule",
    "category": "Calculus",
    "topic": "Integrals",
    "latex": "\\int x^n dx=\\frac{x^{n+1}}{n+1}+C",
    "meaning": "Integrates powers of x.",
    "conditions": "n\u2260-1.",
    "example": "\u222bx\u00b3dx=x\u2074/4+C.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Power Rule"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Area Under Curve",
      "Accumulation",
      "Limits",
      "Change",
      "Instantaneous Rate of Change",
      "Tangent Line",
      "Power Rule"
    ]
  },
  {
    "id": "natural-log-integral",
    "name": "Natural Log Integral",
    "category": "Calculus",
    "topic": "Integrals",
    "latex": "\\int\\frac1x dx=\\ln|x|+C",
    "meaning": "Integral of reciprocal x.",
    "conditions": "x\u22600.",
    "example": "\u222b1/x dx=ln|x|+C.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Natural Log"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Area Under Curve",
      "Accumulation",
      "Limits",
      "Change",
      "Antiderivative",
      "Exponential Form",
      "Inverse Functions"
    ]
  },
  {
    "id": "exponential-integral",
    "name": "Exponential Integral",
    "category": "Calculus",
    "topic": "Integrals",
    "latex": "\\int e^x dx=e^x+C",
    "meaning": "Integral of e^x.",
    "conditions": "All real x.",
    "example": "Antiderivative is itself.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Exponential"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Area Under Curve",
      "Accumulation",
      "Limits",
      "Change",
      "Antiderivative",
      "Derivative of Exponential"
    ]
  },
  {
    "id": "general-exponential-integral",
    "name": "General Exponential Integral",
    "category": "Calculus",
    "topic": "Integrals",
    "latex": "\\int a^x dx=\\frac{a^x}{\\ln a}+C",
    "meaning": "Integral of exponential base a.",
    "conditions": "a>0,a\u22601.",
    "example": "\u222b2\u02e3dx=2\u02e3/ln2+C.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of General Exponential"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Area Under Curve",
      "Accumulation",
      "Limits",
      "Change",
      "Antiderivative",
      "Derivative of General Exponential"
    ]
  },
  {
    "id": "integral-of-sine",
    "name": "Integral of Sine",
    "category": "Calculus",
    "topic": "Trig Integrals",
    "latex": "\\int\\sin x\\,dx=-\\cos x+C",
    "meaning": "Antiderivative of sine.",
    "conditions": "x radians.",
    "example": "Derivative of -cosx is sinx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Cosine"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Trig Functions",
      "Radians",
      "Limits",
      "Change",
      "Accumulation",
      "Area Under Curve",
      "Antiderivative"
    ]
  },
  {
    "id": "integral-of-cosine",
    "name": "Integral of Cosine",
    "category": "Calculus",
    "topic": "Trig Integrals",
    "latex": "\\int\\cos x\\,dx=\\sin x+C",
    "meaning": "Antiderivative of cosine.",
    "conditions": "x radians.",
    "example": "Derivative of sinx is cosx.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Sine"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Trig Functions",
      "Radians",
      "Limits",
      "Change",
      "Accumulation",
      "Area Under Curve",
      "Antiderivative"
    ]
  },
  {
    "id": "integral-of-secant-squared",
    "name": "Integral of Secant Squared",
    "category": "Calculus",
    "topic": "Trig Integrals",
    "latex": "\\int\\sec^2x\\,dx=\\tan x+C",
    "meaning": "Integral of secant squared.",
    "conditions": "cosx\u22600.",
    "example": "Reverse derivative of tangent.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Tangent"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Trig Functions",
      "Radians",
      "Limits",
      "Change",
      "Accumulation",
      "Area Under Curve",
      "Antiderivative"
    ]
  },
  {
    "id": "integral-of-cosecant-squared",
    "name": "Integral of Cosecant Squared",
    "category": "Calculus",
    "topic": "Trig Integrals",
    "latex": "\\int\\csc^2x\\,dx=-\\cot x+C",
    "meaning": "Integral of cosecant squared.",
    "conditions": "sinx\u22600.",
    "example": "Reverse derivative of cotangent.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Derivative of Cotangent"
    ],
    "relatedConcepts": [
      "Antiderivatives",
      "Trig Functions",
      "Radians",
      "Limits",
      "Change",
      "Accumulation",
      "Area Under Curve",
      "Antiderivative"
    ]
  },
  {
    "id": "integration-by-parts",
    "name": "Integration by Parts",
    "category": "Calculus",
    "topic": "Integration Techniques",
    "latex": "\\int u\\,dv=uv-\\int v\\,du",
    "meaning": "Integrates products using reverse product rule.",
    "conditions": "Choose u,dv carefully.",
    "example": "Used for x e\u02e3.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Product Rule"
    ],
    "relatedConcepts": [
      "Substitution",
      "Parts",
      "Algebraic Rewriting",
      "Limits",
      "Change",
      "Accumulation",
      "Product Rule"
    ]
  },
  {
    "id": "u-substitution",
    "name": "U-Substitution",
    "category": "Calculus",
    "topic": "Integration Techniques",
    "latex": "\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du",
    "meaning": "Reverses chain rule.",
    "conditions": "u=g(x).",
    "example": "Used for composite integrals.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Chain Rule"
    ],
    "relatedConcepts": [
      "Substitution",
      "Parts",
      "Algebraic Rewriting",
      "Limits",
      "Change",
      "Accumulation",
      "Chain Rule"
    ]
  },
  {
    "id": "trapezoidal-rule",
    "name": "Trapezoidal Rule",
    "category": "Calculus",
    "topic": "Numerical Integration",
    "latex": "\\int_a^b f(x)dx\\approx\\frac{\\Delta x}{2}\\left(y_0+2y_1+\\cdots+2y_{n-1}+y_n\\right)",
    "meaning": "Approximates area with trapezoids.",
    "conditions": "Equal subintervals.",
    "example": "Numerical integration.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Riemann Sum"
    ],
    "relatedConcepts": [
      "Approximation",
      "Area",
      "Riemann Sums",
      "Limits",
      "Change",
      "Accumulation",
      "Riemann Sum"
    ]
  },
  {
    "id": "riemann-sum",
    "name": "Riemann Sum",
    "category": "Calculus",
    "topic": "Numerical Integration",
    "latex": "\\int_a^b f(x)dx=\\lim_{n\\to\\infty}\\sum_{i=1}^{n}f(x_i^*)\\Delta x",
    "meaning": "Defines integral as limit of sums.",
    "conditions": "Partition norm approaches 0.",
    "example": "Area under curve.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Fundamental Theorem of Calculus"
    ],
    "relatedConcepts": [
      "Approximation",
      "Area",
      "Riemann Sums",
      "Limits",
      "Change",
      "Accumulation",
      "Fundamental Theorem of Calculus"
    ]
  },
  {
    "id": "taylor-series",
    "name": "Taylor Series",
    "category": "Calculus",
    "topic": "Series",
    "latex": "f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(a)}{n!}(x-a)^n",
    "meaning": "Represents function as power series.",
    "conditions": "Requires convergence.",
    "example": "For e\u02e3 around 0.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Maclaurin Series"
    ],
    "relatedConcepts": [
      "Power Series",
      "Approximation",
      "Convergence",
      "Limits",
      "Change",
      "Accumulation",
      "Maclaurin Series"
    ]
  },
  {
    "id": "maclaurin-series",
    "name": "Maclaurin Series",
    "category": "Calculus",
    "topic": "Series",
    "latex": "f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(0)}{n!}x^n",
    "meaning": "Taylor series centered at zero.",
    "conditions": "Requires convergence.",
    "example": "sinx series.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Taylor Series"
    ],
    "relatedConcepts": [
      "Power Series",
      "Approximation",
      "Convergence",
      "Limits",
      "Change",
      "Accumulation",
      "Taylor Series"
    ]
  },
  {
    "id": "geometric-power-series",
    "name": "Geometric Power Series",
    "category": "Calculus",
    "topic": "Series",
    "latex": "\\frac{1}{1-x}=\\sum_{n=0}^{\\infty}x^n",
    "meaning": "Power series for 1/(1-x).",
    "conditions": "|x|<1.",
    "example": "1+x+x\u00b2+...",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Infinite Geometric Series"
    ],
    "relatedConcepts": [
      "Power Series",
      "Approximation",
      "Convergence",
      "Limits",
      "Change",
      "Accumulation",
      "Infinite Geometric Series"
    ]
  },
  {
    "id": "e-to-x-series",
    "name": "E to X Series",
    "category": "Calculus",
    "topic": "Series",
    "latex": "e^x=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}",
    "meaning": "Maclaurin series for e\u02e3.",
    "conditions": "All real x.",
    "example": "1+x+x\u00b2/2!+...",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Maclaurin Series"
    ],
    "relatedConcepts": [
      "Power Series",
      "Approximation",
      "Convergence",
      "Limits",
      "Change",
      "Accumulation",
      "Maclaurin Series"
    ]
  },
  {
    "id": "sine-series",
    "name": "Sine Series",
    "category": "Calculus",
    "topic": "Series",
    "latex": "\\sin x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n+1}}{(2n+1)!}",
    "meaning": "Maclaurin series for sine.",
    "conditions": "All real x.",
    "example": "x-x\u00b3/3!+x\u2075/5!-...",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Cosine Series"
    ],
    "relatedConcepts": [
      "Power Series",
      "Approximation",
      "Convergence",
      "Limits",
      "Change",
      "Accumulation",
      "Cosine Series"
    ]
  },
  {
    "id": "cosine-series",
    "name": "Cosine Series",
    "category": "Calculus",
    "topic": "Series",
    "latex": "\\cos x=\\sum_{n=0}^{\\infty}(-1)^n\\frac{x^{2n}}{(2n)!}",
    "meaning": "Maclaurin series for cosine.",
    "conditions": "All real x.",
    "example": "1-x\u00b2/2!+x\u2074/4!-...",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sine Series"
    ],
    "relatedConcepts": [
      "Power Series",
      "Approximation",
      "Convergence",
      "Limits",
      "Change",
      "Accumulation",
      "Sine Series"
    ]
  },
  {
    "id": "mean",
    "name": "Mean",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "\\bar{x}=\\frac{\\sum x_i}{n}",
    "meaning": "Finds average of dataset.",
    "conditions": "n>0.",
    "example": "Mean of 2,4,6 is 4.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sample Standard Deviation"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Sample Standard Deviation"
    ]
  },
  {
    "id": "weighted-mean",
    "name": "Weighted Mean",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "\\bar{x}_w=\\frac{\\sum w_ix_i}{\\sum w_i}",
    "meaning": "Average with weights.",
    "conditions": "Sum of weights\u22600.",
    "example": "Grades with different weights.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Mean"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Mean"
    ]
  },
  {
    "id": "median-position",
    "name": "Median Position",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "\\text{position}=\\frac{n+1}{2}",
    "meaning": "Finds median location in sorted data.",
    "conditions": "Data ordered.",
    "example": "n=9 gives 5th value.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Mean"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Mean"
    ]
  },
  {
    "id": "range",
    "name": "Range",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "R=x_{\\max}-x_{\\min}",
    "meaning": "Measures spread from min to max.",
    "conditions": "Dataset not empty.",
    "example": "10-2=8.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Interquartile Range"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Interquartile Range"
    ]
  },
  {
    "id": "interquartile-range",
    "name": "Interquartile Range",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "IQR=Q_3-Q_1",
    "meaning": "Measures middle 50% spread.",
    "conditions": "Quartiles defined.",
    "example": "Q\u2083=20,Q\u2081=12 gives 8.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Range"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Range"
    ]
  },
  {
    "id": "population-variance",
    "name": "Population Variance",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "\\sigma^2=\\frac{\\sum(x_i-\\mu)^2}{N}",
    "meaning": "Average squared spread for population.",
    "conditions": "Population data.",
    "example": "Variance before std dev.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Population Standard Deviation"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Population Standard Deviation"
    ]
  },
  {
    "id": "population-standard-deviation",
    "name": "Population Standard Deviation",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "\\sigma=\\sqrt{\\frac{\\sum(x_i-\\mu)^2}{N}}",
    "meaning": "Typical spread for population.",
    "conditions": "Population data.",
    "example": "Square root of variance.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Population Variance"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Population Variance"
    ]
  },
  {
    "id": "sample-variance",
    "name": "Sample Variance",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "s^2=\\frac{\\sum(x_i-\\bar{x})^2}{n-1}",
    "meaning": "Squared spread estimate for sample.",
    "conditions": "n>1.",
    "example": "Uses n-1.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sample Standard Deviation"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Sample Standard Deviation"
    ]
  },
  {
    "id": "sample-standard-deviation",
    "name": "Sample Standard Deviation",
    "category": "Statistics",
    "topic": "Descriptive Statistics",
    "latex": "s=\\sqrt{\\frac{\\sum(x_i-\\bar{x})^2}{n-1}}",
    "meaning": "Typical spread for sample.",
    "conditions": "n>1.",
    "example": "Used in inference.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Mean"
    ],
    "relatedConcepts": [
      "Center",
      "Spread",
      "Data Sets",
      "Data",
      "Probability",
      "Variation",
      "Mean"
    ]
  },
  {
    "id": "z-score",
    "name": "Z-Score",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "z=\\frac{x-\\mu}{\\sigma}",
    "meaning": "Standardizes a value.",
    "conditions": "\u03c3\u22600.",
    "example": "85 with \u03bc75 \u03c35 gives z=2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Normal Distribution"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Normal Distribution"
    ]
  },
  {
    "id": "normal-distribution",
    "name": "Normal Distribution",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac12\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}",
    "meaning": "Density of normal distribution.",
    "conditions": "\u03c3>0.",
    "example": "Bell curve.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Z-Score"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Z-Score"
    ]
  },
  {
    "id": "empirical-rule",
    "name": "Empirical Rule",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "68\\%-95\\%-99.7\\%",
    "meaning": "Approximate normal distribution spread.",
    "conditions": "Approximately normal data.",
    "example": "Within 1,2,3 std devs.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Normal Distribution"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Normal Distribution"
    ]
  },
  {
    "id": "binomial-probability",
    "name": "Binomial Probability",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "P(X=k)=\\binom nk p^k(1-p)^{n-k}",
    "meaning": "Probability of k successes in n trials.",
    "conditions": "Independent Bernoulli trials.",
    "example": "Coin flips.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Combination Formula"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Events",
      "Outcomes"
    ]
  },
  {
    "id": "binomial-mean",
    "name": "Binomial Mean",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "\\mu=np",
    "meaning": "Mean of binomial distribution.",
    "conditions": "Binomial setting.",
    "example": "n=10,p=.5 gives 5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Binomial Probability"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Binomial Probability"
    ]
  },
  {
    "id": "binomial-standard-deviation",
    "name": "Binomial Standard Deviation",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "\\sigma=\\sqrt{np(1-p)}",
    "meaning": "Std dev of binomial distribution.",
    "conditions": "Binomial setting.",
    "example": "n=10,p=.5 gives \u221a2.5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Binomial Mean"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Binomial Mean"
    ]
  },
  {
    "id": "geometric-probability",
    "name": "Geometric Probability",
    "category": "Statistics",
    "topic": "Distributions",
    "latex": "P(X=k)=(1-p)^{k-1}p",
    "meaning": "Probability first success on kth trial.",
    "conditions": "Independent trials.",
    "example": "First heads on 3rd flip.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Expected Value"
    ],
    "relatedConcepts": [
      "Probability Models",
      "Normal Curve",
      "Random Variables",
      "Data",
      "Probability",
      "Variation",
      "Events",
      "Outcomes"
    ]
  },
  {
    "id": "complement-rule",
    "name": "Complement Rule",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "P(A^c)=1-P(A)",
    "meaning": "Probability event does not happen.",
    "conditions": "A event.",
    "example": "If P=.3, complement=.7.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Addition Rule"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Addition Rule"
    ]
  },
  {
    "id": "addition-rule",
    "name": "Addition Rule",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
    "meaning": "Probability of A or B.",
    "conditions": "Subtract overlap.",
    "example": "Avoid double counting.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Complement Rule"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Complement Rule"
    ]
  },
  {
    "id": "multiplication-rule",
    "name": "Multiplication Rule",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "P(A\\cap B)=P(A)P(B|A)",
    "meaning": "Probability of A and B.",
    "conditions": "Conditional probability.",
    "example": "If independent, multiply probabilities.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Conditional Probability"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Conditional Probability"
    ]
  },
  {
    "id": "conditional-probability",
    "name": "Conditional Probability",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "P(A|B)=\\frac{P(A\\cap B)}{P(B)}",
    "meaning": "Probability of A given B.",
    "conditions": "P(B)>0.",
    "example": "Updated probability.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Multiplication Rule"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Outcomes",
      "Multiplication Rule"
    ]
  },
  {
    "id": "bayes-theorem",
    "name": "Bayes Theorem",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "P(A|B)=\\frac{P(B|A)P(A)}{P(B)}",
    "meaning": "Updates probability using evidence.",
    "conditions": "P(B)>0.",
    "example": "Medical testing examples.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Conditional Probability"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Conditional Probability"
    ]
  },
  {
    "id": "expected-value",
    "name": "Expected Value",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "E(X)=\\sum xP(x)",
    "meaning": "Weighted average outcome.",
    "conditions": "Probabilities sum to 1.",
    "example": "Expected winnings.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Mean"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Mean"
    ]
  },
  {
    "id": "variance-of-random-variable",
    "name": "Variance of Random Variable",
    "category": "Statistics",
    "topic": "Probability",
    "latex": "\\operatorname{Var}(X)=E(X^2)-[E(X)]^2",
    "meaning": "Measures spread of random variable.",
    "conditions": "Expected values exist.",
    "example": "Shortcut variance formula.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Expected Value"
    ],
    "relatedConcepts": [
      "Events",
      "Sample Space",
      "Conditional Reasoning",
      "Data",
      "Probability",
      "Variation",
      "Expected Value"
    ]
  },
  {
    "id": "combination-formula-2",
    "name": "Combination Formula",
    "category": "Statistics",
    "topic": "Counting",
    "latex": "\\binom nr=\\frac{n!}{r!(n-r)!}",
    "meaning": "Counts selections without order.",
    "conditions": "0\u2264r\u2264n.",
    "example": "Choose 2 from 5 gives 10.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Permutation Formula"
    ],
    "relatedConcepts": [
      "Permutations",
      "Combinations",
      "Factorials",
      "Data",
      "Probability",
      "Variation",
      "Permutation Formula"
    ]
  },
  {
    "id": "permutation-formula-2",
    "name": "Permutation Formula",
    "category": "Statistics",
    "topic": "Counting",
    "latex": "P(n,r)=\\frac{n!}{(n-r)!}",
    "meaning": "Counts ordered arrangements.",
    "conditions": "0\u2264r\u2264n.",
    "example": "Arrange 2 from 5 gives 20.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Combination Formula"
    ],
    "relatedConcepts": [
      "Permutations",
      "Combinations",
      "Factorials",
      "Data",
      "Probability",
      "Variation",
      "Combination Formula"
    ]
  },
  {
    "id": "factorial",
    "name": "Factorial",
    "category": "Statistics",
    "topic": "Counting",
    "latex": "n!=n(n-1)(n-2)\\cdots1",
    "meaning": "Counts arrangements of n distinct objects.",
    "conditions": "n nonnegative integer; 0!=1.",
    "example": "5!=120.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Permutation Formula"
    ],
    "relatedConcepts": [
      "Permutations",
      "Combinations",
      "Factorials",
      "Data",
      "Probability",
      "Variation",
      "Permutation Formula"
    ]
  },
  {
    "id": "simple-linear-regression",
    "name": "Simple Linear Regression",
    "category": "Statistics",
    "topic": "Regression",
    "latex": "\\hat y=a+bx",
    "meaning": "Prediction line for one-variable regression.",
    "conditions": "Linear model.",
    "example": "Predict y from x.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Correlation Coefficient"
    ],
    "relatedConcepts": [
      "Prediction",
      "Correlation",
      "Line of Best Fit",
      "Data",
      "Probability",
      "Variation",
      "Correlation Coefficient"
    ]
  },
  {
    "id": "correlation-coefficient",
    "name": "Correlation Coefficient",
    "category": "Statistics",
    "topic": "Regression",
    "latex": "r=\\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^2\\sum(y_i-\\bar{y})^2}}",
    "meaning": "Measures linear association.",
    "conditions": "-1\u2264r\u22641.",
    "example": "r near 1 strong positive.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Simple Linear Regression"
    ],
    "relatedConcepts": [
      "Prediction",
      "Correlation",
      "Line of Best Fit",
      "Data",
      "Probability",
      "Variation",
      "Simple Linear Regression"
    ]
  },
  {
    "id": "confidence-interval-mean",
    "name": "Confidence Interval Mean",
    "category": "Statistics",
    "topic": "Inference",
    "latex": "\\bar{x}\\pm z^*\\frac{\\sigma}{\\sqrt n}",
    "meaning": "Confidence interval for mean with known \u03c3.",
    "conditions": "Conditions for z interval.",
    "example": "Estimate population mean.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Standard Error"
    ],
    "relatedConcepts": [
      "Sampling",
      "Uncertainty",
      "Confidence",
      "Data",
      "Probability",
      "Variation",
      "Standard Error"
    ]
  },
  {
    "id": "standard-error",
    "name": "Standard Error",
    "category": "Statistics",
    "topic": "Inference",
    "latex": "SE=\\frac{\\sigma}{\\sqrt n}",
    "meaning": "Standard deviation of sample mean.",
    "conditions": "Known \u03c3 version.",
    "example": "Larger n lowers SE.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Confidence Interval Mean"
    ],
    "relatedConcepts": [
      "Sampling",
      "Uncertainty",
      "Confidence",
      "Data",
      "Probability",
      "Variation",
      "Confidence Interval Mean"
    ]
  },
  {
    "id": "euclidean-division",
    "name": "Euclidean Division",
    "category": "Discrete Math",
    "topic": "Number Theory",
    "latex": "a=bq+r,\\quad 0\\le r<b",
    "meaning": "Represents division with quotient and remainder.",
    "conditions": "b>0.",
    "example": "17=5\u00b73+2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "GCD Euclidean Algorithm"
    ],
    "relatedConcepts": [
      "Integers",
      "Divisibility",
      "Remainders",
      "Counting",
      "Logic",
      "GCD Euclidean Algorithm"
    ]
  },
  {
    "id": "gcd-euclidean-algorithm",
    "name": "GCD Euclidean Algorithm",
    "category": "Discrete Math",
    "topic": "Number Theory",
    "latex": "\\gcd(a,b)=\\gcd(b,a\\bmod b)",
    "meaning": "Computes greatest common divisor.",
    "conditions": "Integers a,b not both zero.",
    "example": "gcd(48,18)=6.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Euclidean Division"
    ],
    "relatedConcepts": [
      "Integers",
      "Divisibility",
      "Remainders",
      "Counting",
      "Logic",
      "Euclidean Division"
    ]
  },
  {
    "id": "lcm-gcd-relation",
    "name": "LCM-GCD Relation",
    "category": "Discrete Math",
    "topic": "Number Theory",
    "latex": "\\operatorname{lcm}(a,b)\\gcd(a,b)=|ab|",
    "meaning": "Relates LCM and GCD.",
    "conditions": "Nonzero integers.",
    "example": "For 6,8: lcm24\u00b7gcd2=48.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "GCD Euclidean Algorithm"
    ],
    "relatedConcepts": [
      "Integers",
      "Divisibility",
      "Remainders",
      "Counting",
      "Logic",
      "GCD Euclidean Algorithm"
    ]
  },
  {
    "id": "modular-congruence",
    "name": "Modular Congruence",
    "category": "Discrete Math",
    "topic": "Number Theory",
    "latex": "a\\equiv b\\pmod n",
    "meaning": "Means a and b have same remainder mod n.",
    "conditions": "n positive integer.",
    "example": "17\u22612 mod 5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Euclidean Division"
    ],
    "relatedConcepts": [
      "Integers",
      "Divisibility",
      "Remainders",
      "Counting",
      "Logic",
      "Euclidean Division"
    ]
  },
  {
    "id": "prime-factorization",
    "name": "Prime Factorization",
    "category": "Discrete Math",
    "topic": "Number Theory",
    "latex": "n=p_1^{a_1}p_2^{a_2}\\cdots p_k^{a_k}",
    "meaning": "Expresses integer as product of prime powers.",
    "conditions": "n>1.",
    "example": "60=2\u00b2\u00b73\u00b75.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "LCM-GCD Relation"
    ],
    "relatedConcepts": [
      "Integers",
      "Divisibility",
      "Remainders",
      "Counting",
      "Logic",
      "LCM-GCD Relation"
    ]
  },
  {
    "id": "arithmetic-sum",
    "name": "Arithmetic Sum",
    "category": "Discrete Math",
    "topic": "Sequences",
    "latex": "1+2+\\cdots+n=\\frac{n(n+1)}2",
    "meaning": "Sums first n positive integers.",
    "conditions": "n positive integer.",
    "example": "1+...+100=5050.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Arithmetic Series"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Counting",
      "Logic",
      "Integers",
      "Arithmetic Series"
    ]
  },
  {
    "id": "sum-of-squares",
    "name": "Sum of Squares",
    "category": "Discrete Math",
    "topic": "Sequences",
    "latex": "1^2+2^2+\\cdots+n^2=\\frac{n(n+1)(2n+1)}6",
    "meaning": "Sums first n squares.",
    "conditions": "n positive integer.",
    "example": "For n=3, sum=14.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Arithmetic Sum"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Counting",
      "Logic",
      "Integers",
      "Arithmetic Sum"
    ]
  },
  {
    "id": "sum-of-cubes-2",
    "name": "Sum of Cubes",
    "category": "Discrete Math",
    "topic": "Sequences",
    "latex": "1^3+2^3+\\cdots+n^3=\\left(\\frac{n(n+1)}2\\right)^2",
    "meaning": "Sums first n cubes.",
    "conditions": "n positive integer.",
    "example": "1\u00b3+2\u00b3+3\u00b3=36.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Sum of Squares"
    ],
    "relatedConcepts": [
      "Patterns",
      "Series",
      "Recursive Thinking",
      "Counting",
      "Logic",
      "Integers",
      "Sum of Squares"
    ]
  },
  {
    "id": "inclusion-exclusion-two-sets",
    "name": "Inclusion-Exclusion Two Sets",
    "category": "Discrete Math",
    "topic": "Set Theory",
    "latex": "|A\\cup B|=|A|+|B|-|A\\cap B|",
    "meaning": "Counts union of two sets.",
    "conditions": "Finite sets.",
    "example": "Avoid double counting overlap.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Addition Rule"
    ],
    "relatedConcepts": [
      "Unions",
      "Intersections",
      "Complements",
      "Counting",
      "Logic",
      "Integers",
      "Addition Rule"
    ]
  },
  {
    "id": "inclusion-exclusion-three-sets",
    "name": "Inclusion-Exclusion Three Sets",
    "category": "Discrete Math",
    "topic": "Set Theory",
    "latex": "|A\\cup B\\cup C|=|A|+|B|+|C|-|A\\cap B|-|A\\cap C|-|B\\cap C|+|A\\cap B\\cap C|",
    "meaning": "Counts union of three sets.",
    "conditions": "Finite sets.",
    "example": "Classic counting tool.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Inclusion-Exclusion Two Sets"
    ],
    "relatedConcepts": [
      "Unions",
      "Intersections",
      "Complements",
      "Counting",
      "Logic",
      "Integers",
      "Inclusion-Exclusion Two Sets"
    ]
  },
  {
    "id": "de-morgan-union",
    "name": "De Morgan Union",
    "category": "Discrete Math",
    "topic": "Logic",
    "latex": "(A\\cup B)^c=A^c\\cap B^c",
    "meaning": "Complement of a union.",
    "conditions": "Set context.",
    "example": "Not(A or B)=not A and not B.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "De Morgan Intersection"
    ],
    "relatedConcepts": [
      "Negation",
      "Truth Values",
      "Statements",
      "Counting",
      "Logic",
      "Integers",
      "De Morgan Intersection"
    ]
  },
  {
    "id": "de-morgan-intersection",
    "name": "De Morgan Intersection",
    "category": "Discrete Math",
    "topic": "Logic",
    "latex": "(A\\cap B)^c=A^c\\cup B^c",
    "meaning": "Complement of an intersection.",
    "conditions": "Set context.",
    "example": "Not(A and B)=not A or not B.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "De Morgan Union"
    ],
    "relatedConcepts": [
      "Negation",
      "Truth Values",
      "Statements",
      "Counting",
      "Logic",
      "Integers",
      "De Morgan Union"
    ]
  },
  {
    "id": "matrix-addition",
    "name": "Matrix Addition",
    "category": "Linear Algebra",
    "topic": "Matrices",
    "latex": "(A+B)_{ij}=A_{ij}+B_{ij}",
    "meaning": "Adds matrices elementwise.",
    "conditions": "Same dimensions.",
    "example": "Add matching entries.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Scalar Multiplication"
    ],
    "relatedConcepts": [
      "Rows and Columns",
      "Linear Transformations",
      "Systems",
      "Vectors",
      "Matrices",
      "Transformations",
      "Linear Systems",
      "Scalar Multiplication"
    ]
  },
  {
    "id": "scalar-multiplication",
    "name": "Scalar Multiplication",
    "category": "Linear Algebra",
    "topic": "Matrices",
    "latex": "(cA)_{ij}=cA_{ij}",
    "meaning": "Multiplies every matrix entry by scalar.",
    "conditions": "Scalar c.",
    "example": "Double every entry.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Matrix Addition"
    ],
    "relatedConcepts": [
      "Rows and Columns",
      "Linear Transformations",
      "Systems",
      "Vectors",
      "Matrices",
      "Transformations",
      "Matrix Addition"
    ]
  },
  {
    "id": "matrix-multiplication",
    "name": "Matrix Multiplication",
    "category": "Linear Algebra",
    "topic": "Matrices",
    "latex": "(AB)_{ij}=\\sum_k A_{ik}B_{kj}",
    "meaning": "Defines matrix product entries.",
    "conditions": "Columns of A = rows of B.",
    "example": "Row times column.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Dot Product"
    ],
    "relatedConcepts": [
      "Rows and Columns",
      "Linear Transformations",
      "Systems",
      "Vectors",
      "Matrices",
      "Transformations",
      "Linear Systems",
      "Dot Product"
    ]
  },
  {
    "id": "2x2-determinant",
    "name": "2x2 Determinant",
    "category": "Linear Algebra",
    "topic": "Determinants",
    "latex": "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc",
    "meaning": "Determinant of 2x2 matrix.",
    "conditions": "2x2 matrix.",
    "example": "[[1,2],[3,4]] det=-2.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Matrix Inverse 2x2"
    ],
    "relatedConcepts": [
      "Matrix Invertibility",
      "Area Scaling",
      "Vectors",
      "Matrices",
      "Transformations",
      "Matrix Inverse 2x2"
    ]
  },
  {
    "id": "matrix-inverse-2x2",
    "name": "Matrix Inverse 2x2",
    "category": "Linear Algebra",
    "topic": "Matrices",
    "latex": "A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}",
    "meaning": "Inverse of 2x2 matrix.",
    "conditions": "ad-bc\u22600.",
    "example": "Used to solve systems.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "2x2 Determinant"
    ],
    "relatedConcepts": [
      "Rows and Columns",
      "Linear Transformations",
      "Systems",
      "Vectors",
      "Matrices",
      "Transformations",
      "Linear Systems",
      "2x2 Determinant"
    ]
  },
  {
    "id": "dot-product",
    "name": "Dot Product",
    "category": "Linear Algebra",
    "topic": "Vectors",
    "latex": "\\mathbf a\\cdot\\mathbf b=\\sum_i a_i b_i",
    "meaning": "Measures vector alignment.",
    "conditions": "Same dimension.",
    "example": "(1,2)\u00b7(3,4)=11.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Vector Magnitude"
    ],
    "relatedConcepts": [
      "Magnitude",
      "Direction",
      "Components",
      "Vectors",
      "Matrices",
      "Transformations",
      "Vector Magnitude"
    ]
  },
  {
    "id": "vector-magnitude",
    "name": "Vector Magnitude",
    "category": "Linear Algebra",
    "topic": "Vectors",
    "latex": "\\|\\mathbf v\\|=\\sqrt{v_1^2+v_2^2+\\cdots+v_n^2}",
    "meaning": "Length of vector.",
    "conditions": "Euclidean norm.",
    "example": "||(3,4)||=5.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Dot Product"
    ],
    "relatedConcepts": [
      "Magnitude",
      "Direction",
      "Components",
      "Vectors",
      "Matrices",
      "Transformations",
      "Dot Product"
    ]
  },
  {
    "id": "dot-product-angle",
    "name": "Dot Product Angle",
    "category": "Linear Algebra",
    "topic": "Vectors",
    "latex": "\\mathbf a\\cdot\\mathbf b=\\|\\mathbf a\\|\\|\\mathbf b\\|\\cos\\theta",
    "meaning": "Relates dot product to angle.",
    "conditions": "Nonzero vectors.",
    "example": "Find angle between vectors.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Dot Product"
    ],
    "relatedConcepts": [
      "Magnitude",
      "Direction",
      "Components",
      "Vectors",
      "Matrices",
      "Transformations",
      "Dot Product"
    ]
  },
  {
    "id": "cross-product-magnitude",
    "name": "Cross Product Magnitude",
    "category": "Linear Algebra",
    "topic": "Vectors",
    "latex": "\\|\\mathbf a\\times\\mathbf b\\|=\\|\\mathbf a\\|\\|\\mathbf b\\|\\sin\\theta",
    "meaning": "Area/orthogonal product magnitude.",
    "conditions": "3D vectors.",
    "example": "Area of parallelogram.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Dot Product Angle"
    ],
    "relatedConcepts": [
      "Magnitude",
      "Direction",
      "Components",
      "Vectors",
      "Matrices",
      "Transformations",
      "Dot Product Angle"
    ]
  },
  {
    "id": "eigenvalue-equation",
    "name": "Eigenvalue Equation",
    "category": "Linear Algebra",
    "topic": "Eigenvalues",
    "latex": "A\\mathbf v=\\lambda\\mathbf v",
    "meaning": "Defines eigenvalues and eigenvectors.",
    "conditions": "v\u22600.",
    "example": "Transformation preserves direction.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Characteristic Equation"
    ],
    "relatedConcepts": [
      "Linear Transformations",
      "Scaling",
      "Direction",
      "Vectors",
      "Matrices",
      "Transformations",
      "Characteristic Equation"
    ]
  },
  {
    "id": "characteristic-equation",
    "name": "Characteristic Equation",
    "category": "Linear Algebra",
    "topic": "Eigenvalues",
    "latex": "\\det(A-\\lambda I)=0",
    "meaning": "Finds eigenvalues of matrix.",
    "conditions": "Square matrix.",
    "example": "Solve polynomial in \u03bb.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Eigenvalue Equation"
    ],
    "relatedConcepts": [
      "Linear Transformations",
      "Scaling",
      "Direction",
      "Vectors",
      "Matrices",
      "Transformations",
      "Eigenvalue Equation"
    ]
  },
  {
    "id": "linear-combination",
    "name": "Linear Combination",
    "category": "Linear Algebra",
    "topic": "Vectors",
    "latex": "\\mathbf v=c_1\\mathbf v_1+\\cdots+c_k\\mathbf v_k",
    "meaning": "Combines vectors with scalar weights.",
    "conditions": "Vectors same space.",
    "example": "Span concept.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Span"
    ],
    "relatedConcepts": [
      "Magnitude",
      "Direction",
      "Components",
      "Vectors",
      "Matrices",
      "Transformations",
      "Span"
    ]
  },
  {
    "id": "span",
    "name": "Span",
    "category": "Linear Algebra",
    "topic": "Vectors",
    "latex": "\\operatorname{span}\\{v_1,\\ldots,v_k\\}=\\{c_1v_1+\\cdots+c_kv_k\\}",
    "meaning": "Set of all linear combinations.",
    "conditions": "Same vector space.",
    "example": "Plane/line generated by vectors.",
    "variables": [
      "Variables depend on the specific formula.",
      "Use consistent units and confirm each symbol before substituting."
    ],
    "mistakes": [
      "Using the formula outside its conditions.",
      "Mixing up variables or units.",
      "Forgetting domain restrictions, signs, or constants."
    ],
    "related": [
      "Linear Combination"
    ],
    "relatedConcepts": [
      "Magnitude",
      "Direction",
      "Components",
      "Vectors",
      "Matrices",
      "Transformations",
      "Linear Combination"
    ]
  }
];
