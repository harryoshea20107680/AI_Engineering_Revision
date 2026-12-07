# AI Engineering — Question Bank

**Module:** SETU AI Engineering 2026–27  
**Course material:** [AI Engineering module website](https://setu-ai-engineering.github.io/ai26-y84v/index.html)

Questions, answer options and correct answers are recorded below in the order supplied.


## Original sample exam questions

## Question 1 (1 mark)

True or False: Like k-means and unlike density-based clustering, hierarchical clustering methods require a predefined number of clusters.

- True
- False

**Correct answer:** False

**Explanation:** Hierarchical clustering can construct a hierarchy without specifying the number of clusters in advance. A dendrogram can be cut at a chosen height to obtain clusters.

## Question 2 (1 mark)

As the number of training examples goes to infinity, a model trained on that data will have lower variance

- True
- False

**Correct answer:** True (under the usual bias–variance assumptions)

**Explanation:** More independent training examples generally reduce the sensitivity of the fitted model to the particular training sample. This is not a universal guarantee for every learning algorithm.

## Question 3 (1 mark)

What is a commonly used technique for determining the optimal number of clusters in k-means clustering?

- a. Selecting a fixed number of clusters based on prior knowledge of the dataset.
- b. Evaluating the total intra-cluster variance for different cluster numbers.
- c. Choosing the number of clusters randomly to explore different possibilities.
- d. Counting the number of data points and using it as a guide to the number of clusters.

**Correct answer:** b. Evaluating the total intra-cluster variance for different cluster numbers.

**Explanation:** The elbow method compares within-cluster sums of squared distances for different values of k, looking for a point where further improvements diminish.

## Question 4 (2 marks)

A distribution plot showing Age of students coloured by whether they progressed from that year or not.

Review this distribution plot, which shows, for students in college, how progression from first year to second year depends on the age on entering the course. After reviewing the plot, please complete the following statement.

Progression at the end of first year has [Answer 1] and a pandas analytical function that might be able to support your finding would be [Answer 2].

**Answer 1 options:**

- no obvious dependancy
- strong
- a weak

**Answer 2 options:**

- value_counts()
- crosstab

**Correct answer 1:** no obvious dependancy

**Correct answer 2:** crosstab

**Explanation:** The progression and non-progression bars have similar relative proportions across the main age groups (approximately 78% progress). There is no obvious dependency on age in the plot. A normalized cross-tabulation, pd.crosstab(df["age"], df["progress"], normalize="index"), can compare progression rates across ages. The visual assessment does not establish statistical independence.

## Question 5 (1 mark)

Which combinations of methods are commonly used to manage both bias and variance when training decision trees?

- a. B. Combining trees to create a random forest
- b. A. Limiting maximum depth of the tree
- c. C. Pruning the tree after it is grown
- d. D. Removing randomness when splitting nodes

**Correct answers:** a, b, c (using the displayed quiz option letters).

**Explanation:** Depth limits and pruning reduce tree complexity and can reduce variance at the cost of increased bias. Random forests average multiple trees to reduce variance. The lecture explicitly discusses depth limits and random forests; pruning is an additional standard decision-tree technique.

## Question 6 (1 mark)

Given β₀ = 1 and β₁ = 2, what is the predicted value ŷ of the simple (univariate) linear model when x = 3?

- a. 5
- b. 7
- c. 6
- d. 8

**Correct answer:** b. 7

**Explanation:** ŷ = β₀ + β₁x = 1 + 2(3) = 7.

## Question 7 (1 mark)

A funnel-shaped pattern in a residuals-versus-fitted plot typically indicates:

- a. Heteroscedasticity
- b. That the dataset is linearly separable
- c. Multicollinearity
- d. Normal residuals
- e. That the model is perfectly specified

**Correct answer:** a. Heteroscedasticity

**Explanation:** The spread of residuals changes with fitted values, violating the constant-variance (homoscedasticity) assumption.

## Question 8 (1 mark)

Which statements about the confusion matrix are TRUE?

- a. It summarizes counts of true positives, true negatives, false positives, and false negatives.
- b. It directly provides probability estimates for each class.
- c. Its values change when the data is undersampled
- d. It helps compute metrics such as precision and recall.
- e. It is only applicable to binary classification.

**Correct answers:** a, c, d

**Explanation:** A confusion matrix counts classification outcomes and supports metrics such as precision and recall. Undersampling the evaluated data changes the raw counts; undersampling training data alone does not necessarily change an unchanged test-set confusion matrix. Confusion matrices also support multiclass classification and do not directly provide per-observation class probabilities.

---

# Additional practice questions (Questions 9–108)

**Exam format:** 30 questions, 1 mark each; 45 minutes (13:25–14:10); worth 10% of the module grade. MCQs may have one or more correct options, and incorrect selections can be penalised. The exact negative-marking weights have not been supplied. For practice, select every option you believe is correct; do not assume there is only one answer.

The following 100 questions are original revision exercises inspired by the module handouts and practical briefings. They are not official exam questions. Numerical scenarios use illustrative values unless stated otherwise. The topic distribution is a revision choice, not a forecast of the real exam. Answers and short explanations follow each question.

## Module overview

**Course sources:** [Module Overview](https://setu-ai-engineering.github.io/ai26-y84v/topics/01-Module_Overview/index.html)

## Question 9 (1 mark)

Which of the following tasks are examples of supervised learning?

- a. Predicting whether a student will progress to second year
- b. Predicting a car's fuel consumption from its specifications
- c. Reducing a feature matrix using PCA
- d. Classifying labelled Iris flowers by species
- e. Grouping customers without known labels

**Correct answers:** a, b, d

**Explanation:** Supervised learning uses known targets during training, whether numeric or categorical.

## Question 10 (1 mark)

True or False: Clustering requires a target label for every training observation.

- True
- False

**Correct answer:** False

**Explanation:** Clustering finds structure without supplied target labels.

## Question 11 (1 mark)

Which of the following are desirable in an ethical ML workflow?

- a. Providing transparency where possible
- b. Supporting validation and auditability
- c. Using representative training data
- d. Assuming pseudonymisation always guarantees anonymity
- e. Ignoring systematic differences in model performance across groups

**Correct answers:** a, b, c

**Explanation:** Representation, transparency and validation help reduce unfair or unaccountable predictions.

## Question 12 (1 mark)

In a data mining workflow, what is the main purpose of evaluating a predictive model on unseen observations?

- a. Choosing the target after seeing predictions
- b. Estimating how well it generalises beyond its training data
- c. Increasing the number of predictor columns
- d. Guaranteeing that the model is causal

**Correct answer:** b. Estimating how well it generalises beyond its training data

**Explanation:** Evaluation estimates generalisation, not causation or training fit.

## Question 13 (1 mark)

Which statements about classical machine learning and deep learning are generally true?

- a. Deep learning can learn feature representations during training
- b. Classical models are often easier to interpret than large deep neural networks
- c. Classical workflows often involve explicit feature engineering
- d. Deep learning always requires less training data
- e. Classical models can be effective on relatively small tabular datasets

**Correct answers:** a, b, c, e

**Explanation:** The introductory lecture contrasts explicit feature preparation and learned representations.

## Motivating example — classification and KNN

**Course sources:** [Motivating Example](https://setu-ai-engineering.github.io/ai26-y84v/topics/02-Motivating_Example/index.html)

## Question 14 (1 mark)

Which of the following are features in the standard Iris classification dataset?

- a. Sepal width
- b. Petal width
- c. Petal length
- d. Predicted species probability
- e. Species name

**Correct answers:** a, b, c

**Explanation:** The four inputs are sepal length and width and petal length and width; species is the target.

## Question 15 (1 mark)

Why is k-nearest neighbours (KNN) commonly described as a lazy learner?

- a. Much of its computation occurs when predicting a new observation using stored examples
- b. It randomly predicts a class without training data
- c. It must optimise a deep neural network before prediction
- d. It cannot make predictions until every feature is categorical

**Correct answer:** a. Much of its computation occurs when predicting a new observation using stored examples

**Explanation:** KNN retains examples and uses neighbourhood comparisons at prediction time.

## Question 16 (1 mark)

A KNN classifier uses k = 5 and uniform voting. Its neighbours have labels A, B, B, A, B. What is the predicted class?

- a. A and B equally
- b. B
- c. Impossible without fitting a linear model
- d. A

**Correct answer:** b. B

**Explanation:** B receives three votes compared with two for A.

## Question 17 (1 mark)

What is likely to happen when k is increased substantially in a uniformly weighted KNN classifier?

- a. Training examples are automatically removed
- b. The classifier becomes a clustering algorithm
- c. Sensitivity to individual noisy observations usually decreases
- d. Decision boundaries generally become smoother
- e. Bias may increase if the boundary becomes too smooth

**Correct answers:** c, d, e

**Explanation:** A larger neighbourhood averages over local variation, which can increase bias and reduce variance.

## Question 18 (1 mark)

Which statements about k in KNN are true?

- a. It must always be odd
- b. It is a hyperparameter
- c. It can be selected using validation or cross-validation
- d. It must equal the number of target classes
- e. It is a coefficient fitted by ordinary least squares

**Correct answers:** b, c

**Explanation:** Odd k can reduce ties in some binary problems but is not a requirement.

## Question 19 (1 mark)

Two observations have features (1, 2) and (4, 6). What is their Euclidean distance?

- a. 7
- b. 25
- c. 3.5
- d. 5

**Correct answer:** d. 5

**Explanation:** The square root of (4 − 1)² + (6 − 2)² is 5.

## Question 20 (1 mark)

True or False: KNN predictions using Euclidean distance can be dominated by a feature with a much larger numerical scale than the other features.

- True
- False

**Correct answer:** True

**Explanation:** Distance is affected by the scale of each coordinate, so scaling can be important.

## Question 21 (1 mark)

An Iris classifier correctly predicts 26 of 30 test observations. What is its accuracy to one decimal place?

- a. 80.0%
- b. 13.3%
- c. 86.7%
- d. 96.2%

**Correct answer:** c. 86.7%

**Explanation:** Accuracy is 26 divided by 30.

## Data handling — Python, NumPy and pandas

**Course sources:** [Data Handling](https://setu-ai-engineering.github.io/ai26-y84v/topics/03-Data_Handling/index.html)

## Question 22 (1 mark)

Which pandas structures are commonly used to represent a one-dimensional labelled array and a two-dimensional labelled table, respectively?

- a. Series and DataFrame
- b. Dictionary and list
- c. ndarray and tuple
- d. DataFrame and Series

**Correct answer:** a. Series and DataFrame

**Explanation:** A Series represents one labelled dimension, while a DataFrame has rows and columns.

## Question 23 (1 mark)

Which expression selects the rows in df where the column Age is greater than 21?

- a. `df.loc['Age', 21]`
- b. `df['Age' > 21]`
- c. `df[df['Age'] > 21]`
- d. `df['Age'].mean()`

**Correct answer:** c. `df[df['Age'] > 21]`

**Explanation:** Boolean indexing keeps rows for which the comparison is true.

## Question 24 (1 mark)

Which statements about pandas indexing are true?

- a. `.iloc` selects by column names rather than positions
- b. `.iloc` is integer-position-based
- c. `.loc` can only select rows, never columns
- d. `.loc` is primarily label-based

**Correct answers:** b, d

**Explanation:** Indexing by labels and integer positions are distinct operations.

## Question 25 (1 mark)

A DataFrame contains 120 rows and 6 columns. What is the value of `df.shape`?

- a. 120
- b. (6, 120)
- c. (120, 6)
- d. 720

**Correct answer:** c. (120, 6)

**Explanation:** The shape tuple gives rows first and columns second.

## Question 26 (1 mark)

True or False: Adding a scalar to a NumPy numeric array can apply the operation to every element without an explicit Python loop.

- True
- False

**Correct answer:** True

**Explanation:** Vectorised operations and broadcasting enable elementwise arithmetic.

## Question 27 (1 mark)

What does `np.array([2, 4, 6]) * 3` produce?

- a. A NumPy array containing [6, 12, 18]
- b. 36
- c. [5, 7, 9]
- d. [2, 4, 6, 2, 4, 6, 2, 4, 6]

**Correct answer:** a. A NumPy array containing [6, 12, 18]

**Explanation:** Multiplication of a NumPy array by a scalar is elementwise.

## Question 28 (1 mark)

Which of the following are appropriate pandas operations for inspecting or loading tabular data?

- a. `df.head()` to preview rows
- b. `df.shape()` to train a classifier
- c. `df.predict()` to generate fitted values
- d. `pd.read_csv()` to load a CSV file
- e. `df.info()` to inspect columns and non-null counts

**Correct answers:** a, d, e

**Explanation:** These are standard loading and inspection operations; shape is an attribute, not a model method.

## Question 29 (1 mark)

A DataFrame contains Department and Salary columns. Which expression computes mean Salary separately for each Department?

- a. `df.groupby('Department')['Salary'].mean()`
- b. `pd.crosstab(df['Salary'], df['Salary'])`
- c. `df.groupby('Salary')['Department'].count()`
- d. `df['Salary'].value_counts()`

**Correct answer:** a. `df.groupby('Department')['Salary'].mean()`

**Explanation:** Grouping by Department and aggregating Salary gives the requested summaries.

## Exploratory data analysis — all three passes and visualisation

**Course sources:** [Exploratory Data Analysis](https://setu-ai-engineering.github.io/ai26-y84v/topics/04-Exploratory_Data_Analysis/index.html) · [Exploratory Data Analysis2](https://setu-ai-engineering.github.io/ai26-y84v/topics/05-Exploratory_Data_Analysis2/index.html)

## Question 30 (1 mark)

Which activities are most appropriate during the first pass of EDA?

- a. Identifying obvious missing or invalid values
- b. Inspecting data types and checking column meanings
- c. Selecting a final model solely from test accuracy
- d. Drawing causal conclusions before inspecting the data
- e. Checking the dimensions and initial contents of the dataset

**Correct answers:** a, b, e

**Explanation:** The first pass focuses on loading, understanding and initial cleaning.

## Question 31 (1 mark)

Which activities principally belong to the second pass of EDA?

- a. Examining distributions of individual features
- b. Identifying unusual values using univariate summaries or plots
- c. Estimating final prediction accuracy
- d. Checking the target distribution
- e. Deploying a final model

**Correct answers:** a, b, d

**Explanation:** Pass two concentrates on individual variables, including the target.

## Question 32 (1 mark)

The third pass of EDA principally investigates which of the following?

- a. Potentially useful predictive features
- b. Creating file paths for data loading
- c. Relationships between predictor variables
- d. Relationships between features and the target
- e. Installing Python packages

**Correct answers:** a, c, d

**Explanation:** The third pass studies relationships and informs feature selection.

## Question 33 (1 mark)

Which statements about the data values [2, 3, 3, 4, 100] are true?

- a. The mean is 3
- b. The distribution contains a large potential outlier
- c. The median is 3
- d. The mode is 100
- e. The mean is more influenced by the large value than the median

**Correct answers:** b, c, e

**Explanation:** The mean is 22.4; the median and mode are both 3.

## Question 34 (1 mark)

A numeric feature has Q1 = 10 and Q3 = 18. Which observation is beyond the usual 1.5 × IQR upper fence?

- a. 30
- b. 22
- c. 31
- d. 18

**Correct answer:** c. 31

**Explanation:** IQR is 8; the upper fence is 18 + 12 = 30.

## Question 35 (1 mark)

An HR dataset has a numeric MonthlyIncome feature and categorical Attrition target. Which plots can help compare income distributions by attrition status?

- a. A histogram of row index without attrition information
- b. A violin plot of income grouped by Attrition
- c. Overlaid income histograms separated by Attrition
- d. A pie chart of employee identifiers
- e. A boxplot of MonthlyIncome grouped by Attrition

**Correct answers:** b, c, e

**Explanation:** These plots compare a numerical variable across categories.

## Question 36 (1 mark)

True or False: A Pearson correlation close to zero establishes that two variables are statistically independent.

- True
- False

**Correct answer:** False

**Explanation:** Pearson correlation measures linear association; nonlinear dependence can exist even when it is zero.

## Question 37 (1 mark)

Two departments have 80/100 and 40/50 employees retained, respectively. Which conclusions are justified?

- a. The departments have identical employee counts
- b. Both departments have an 80% retention rate
- c. Raw retention counts alone can mislead when group sizes differ
- d. Retention is twice as likely in the first department
- e. A count plot without group denominators proves the first department performs better

**Correct answers:** b, c

**Explanation:** Comparing proportions accounts for different group sizes; identical sample rates do not establish population independence.

## Question 38 (1 mark)

Which statements about missing data are true?

- a. Rows with missing values can never be used in machine learning
- b. Dropping rows may remove useful information or introduce bias
- c. A missing-value strategy should consider why values are missing
- d. `df.isna().sum()` can count missing values by column
- e. Replacing all missing values with zero is always safe

**Correct answers:** b, c, d

**Explanation:** Missingness may require inspection, imputation or exclusion depending on its context.

## Question 39 (1 mark)

In a seaborn scatterplot of TotalWorkingYears against MonthlyIncome, what is the purpose of `hue='Attrition'`?

- a. It encodes Attrition categories using different colours
- b. It computes a regression coefficient for each observation
- c. It converts income into a categorical target
- d. It removes all non-attrition observations

**Correct answer:** a. It encodes Attrition categories using different colours

**Explanation:** Hue adds a visual grouping dimension, as in the HR analytics practical.

## Data modelling, encoding, scaling and validation

**Course sources:** [Data Modelling](https://setu-ai-engineering.github.io/ai26-y84v/topics/06-Data_Modelling/index.html)

## Question 40 (1 mark)

In a supervised learning problem with 150 observations and four predictors, what are typical shapes of X and y for one target per observation?

- a. X: (150, 5), y: (4,)
- b. X: (4, 150), y: (4,)
- c. X: (150, 4), y: (150,)
- d. X: (150,), y: (150, 4)

**Correct answer:** c. X: (150, 4), y: (150,)

**Explanation:** The feature matrix has one row per observation and one column per predictor; y has one target per row.

## Question 41 (1 mark)

A model has a very low training error but much higher validation error. Which statements are reasonable?

- a. This proves the model has high bias and zero variance
- b. Selecting an even more flexible model is guaranteed to solve the problem
- c. The gap proves that the target is normally distributed
- d. Reducing model complexity may help
- e. The model may be overfitting

**Correct answers:** d, e

**Explanation:** The generalisation gap is a common sign of overfitting, although distribution differences may also cause it.

## Question 42 (1 mark)

True or False: A model with high bias can have low variance because it is too restrictive to capture the underlying relationship.

- True
- False

**Correct answer:** True

**Explanation:** An inflexible model may consistently underfit different training samples.

## Question 43 (1 mark)

In the usual squared-error bias–variance decomposition, which terms contribute to expected prediction error?

- a. Model variance
- b. The number of DataFrame columns alone
- c. Irreducible noise
- d. Test set row order
- e. Squared bias

**Correct answers:** a, c, e

**Explanation:** Expected squared prediction error decomposes into squared bias, variance and noise under the standard assumptions.

## Question 44 (1 mark)

What is the main purpose of `stratify=y` in a classification train-test split?

- a. To remove the need for a test set
- b. To approximately preserve the original class proportions in each subset
- c. To ensure each target class is equally frequent regardless of original proportions
- d. To standardise all numerical features

**Correct answer:** b. To approximately preserve the original class proportions in each subset

**Explanation:** Stratification attempts to retain class proportions, including when labels are imbalanced.

## Question 45 (1 mark)

For an 80:20 train-test split of 150 Iris observations, how many observations are in the test set?

- a. 120
- b. 15
- c. 80
- d. 30

**Correct answer:** d. 30

**Explanation:** 20% of 150 is 30.

## Question 46 (1 mark)

Which statements about one-hot and ordinal encoding are true?

- a. Encoding red=1, green=2 and blue=3 always preserves meaningful distances
- b. Ordinal encoding can represent a meaningful ordering such as small, medium, large
- c. One-hot encoding requires all categorical features to have exactly two categories
- d. `pd.get_dummies()` can create indicator columns
- e. One-hot encoding is appropriate for unordered categories such as colour

**Correct answers:** b, d, e

**Explanation:** Nominal categories have no inherent order; ordinal categories do.

## Question 47 (1 mark)

A scaler fitted on training data has mean 20 and standard deviation 5. What is the standardised value of x = 30?

- a. 2
- b. 0.5
- c. 6
- d. 10

**Correct answer:** a. 2

**Explanation:** Standardisation uses (30 − 20)/5 = 2.

## Question 48 (1 mark)

Which actions are appropriate when evaluating a model that requires scaling?

- a. Fit the scaler using the training data
- b. Fit the scaler on the full dataset before cross-validation to guarantee independence
- c. Apply the fitted training scaler to the test data
- d. Fit preprocessing separately inside each cross-validation training fold
- e. Fit a different scaler on the test data

**Correct answers:** a, c, d

**Explanation:** Learning preprocessing from held-out data can cause leakage and inconsistent evaluation.

## Question 49 (1 mark)

Which statements about cross-validation and hyperparameter tuning are true?

- a. The final test set should be repeatedly used to tune hyperparameters
- b. K-fold cross-validation trains on different subsets and validates on held-out folds
- c. A validation score can help compare choices of k or feature subsets
- d. Variation across fold scores can indicate uncertainty in model performance
- e. Cross-validation always produces identical scores across folds

**Correct answers:** b, c, d

**Explanation:** Cross-validation provides repeated evaluation for selecting model configurations; final testing should remain separate.

## Regression 1 — fitting, assumptions and loss

**Course sources:** [Regression1](https://setu-ai-engineering.github.io/ai26-y84v/topics/07-Regression1/index.html)

## Question 50 (1 mark)

A multiple linear regression model is ŷ = 4 + 2x₁ − 3x₂. What is ŷ when x₁ = 5 and x₂ = 2?

- a. 8
- b. −8
- c. 12
- d. 20

**Correct answer:** a. 8

**Explanation:** Substitute the two features: 4 + 10 − 6 = 8.

## Question 51 (1 mark)

If the observed target is 15 and the predicted value is 18, what is the residual using observed minus predicted?

- a. 33
- b. −3
- c. 0
- d. 3

**Correct answer:** b. −3

**Explanation:** Residual = y − ŷ = 15 − 18.

## Question 52 (1 mark)

Which objective is minimised by ordinary least squares (OLS) linear regression?

- a. The sum of absolute feature values
- b. The sum of squared residuals
- c. The number of incorrectly classified observations
- d. The sum of signed residuals alone

**Correct answer:** b. The sum of squared residuals

**Explanation:** OLS selects coefficients to minimise squared prediction errors on the fitted data.

## Question 53 (1 mark)

True or False: In simple linear regression with an intercept, the slope gives the predicted change in the target for a one-unit increase in the predictor.

- True
- False

**Correct answer:** True

**Explanation:** The slope describes the change in the fitted line per unit of x, not necessarily a causal effect.

## Question 54 (1 mark)

Which statements about a residuals-versus-fitted plot are true?

- a. Residuals must all equal zero for a useful model
- b. A high R² guarantees there will be no visible pattern
- c. A random cloud around zero with roughly constant spread is generally desirable
- d. A spread that grows with fitted values suggests non-constant error variance
- e. A curved systematic pattern may indicate an inadequately modelled relationship

**Correct answers:** c, d, e

**Explanation:** Residual plots help diagnose functional form and error variance.

## Question 55 (1 mark)

For residuals −2, 1 and 3, what is the mean squared error (MSE)?

- a. 14/3
- b. 2
- c. 14
- d. √(14/3)

**Correct answer:** a. 14/3

**Explanation:** The squared residuals are 4, 1 and 9; their mean is 14/3.

## Question 56 (1 mark)

For the same residuals −2, 1 and 3, which value is the mean absolute error (MAE)?

- a. 2
- b. 14/3
- c. 2/3
- d. √(14/3)

**Correct answer:** a. 2

**Explanation:** MAE is (2 + 1 + 3)/3 = 2.

## Question 57 (1 mark)

Which statements about regression error metrics are true?

- a. MSE is always numerically smaller than MAE
- b. Squared error places relatively greater emphasis on large residuals than absolute error
- c. MAE cancels positive and negative errors
- d. RMSE is expressed in the same units as the target
- e. Lower MAE on the same evaluation data indicates smaller average absolute prediction error

**Correct answers:** b, d, e

**Explanation:** Absolute and squared losses treat the magnitude of errors differently; RMSE restores the original units.

## Question 58 (1 mark)

A model fitted with an intercept has residual sum of squares 20 and total sum of squares 100. What is its R²?

- a. 0.04
- b. 0.8
- c. 0.2
- d. 1.2

**Correct answer:** b. 0.8

**Explanation:** R² = 1 − RSS/TSS = 1 − 20/100.

## Question 59 (1 mark)

Which of the following are standard considerations for the classical linear regression model?

- a. Whether errors are independent under the usual independent-observations model
- b. Whether the target must contain exactly two categories
- c. Whether the conditional mean relationship is adequately represented by the model
- d. Whether every predictor must be normally distributed
- e. Whether errors have approximately constant variance

**Correct answers:** a, c, e

**Explanation:** Linearity of the modelled mean, error variance and independence matter; predictors need not be normal.

## Question 60 (1 mark)

A diamond-price model has a coefficient of 500 for carat weight. Assuming the model is additive and has no interaction with carat, what does this coefficient mean?

- a. The model has exactly 500 currency units of residual error
- b. Every diamond costs 500
- c. Predicted price increases by 500 currency units per additional carat, holding other predictors fixed
- d. 500% more price for every unit of carat

**Correct answer:** c. Predicted price increases by 500 currency units per additional carat, holding other predictors fixed

**Explanation:** A multiple regression coefficient describes the conditional fitted change associated with a feature.

## Classification 1 — metrics, logistic regression and PCA

**Course sources:** [Classification1](https://setu-ai-engineering.github.io/ai26-y84v/topics/08-Classification1/index.html)

## Question 61 (1 mark)

A binary classifier reports TP = 40, FP = 10, TN = 45 and FN = 5. What is its precision?

- a. 90%
- b. 80%
- c. 85%
- d. 88.9%

**Correct answer:** b. 80%

**Explanation:** Precision = TP/(TP + FP) = 40/50.

## Question 62 (1 mark)

For TP = 40, FP = 10, TN = 45 and FN = 5, what is the recall (sensitivity), rounded to one decimal place?

- a. 88.9%
- b. 85.0%
- c. 81.8%
- d. 80.0%

**Correct answer:** a. 88.9%

**Explanation:** Recall = TP/(TP + FN) = 40/45.

## Question 63 (1 mark)

Which statements about false positives and false negatives are true?

- a. Recall is especially relevant when missing positive cases is costly
- b. Precision and recall are always identical
- c. A false positive is an actual negative predicted as positive
- d. A false negative is an actual positive predicted as negative
- e. Specificity is the proportion of actual positives correctly detected

**Correct answers:** a, c, d

**Explanation:** Recall measures detected positives, while specificity measures correctly classified negatives.

## Question 64 (1 mark)

A dataset contains 990 negative and 10 positive cases. A model predicts negative for every case. Which statements are true?

- a. It has ten true positives
- b. Its recall for the positive class is zero
- c. Its recall for the positive class is 99%
- d. Its accuracy is 99%
- e. Accuracy alone would give a misleading impression of its ability to detect positives

**Correct answers:** b, d, e

**Explanation:** The model correctly labels all negatives but misses every positive case.

## Question 65 (1 mark)

Which expression represents the F1-score in terms of precision P and recall R, assuming P + R > 0?

- a. 2PR/(P + R)
- b. P × R
- c. P + R
- d. (P + R)/2

**Correct answer:** a. 2PR/(P + R)

**Explanation:** F1 is the harmonic mean of precision and recall.

## Question 66 (1 mark)

Which statements about binary logistic regression are true?

- a. The logistic function maps a linear score to a probability between 0 and 1
- b. A classification threshold can convert the probability to a class label
- c. It predicts an unrestricted numeric target exactly like OLS
- d. The log-odds are modelled as a linear combination of features
- e. The target must have more than two classes

**Correct answers:** a, b, d

**Explanation:** Binary logistic regression models class probability through the logistic link.

## Question 67 (1 mark)

When the linear score z = β₀ + β₁x in binary logistic regression is zero, what is the predicted positive-class probability?

- a. 0
- b. 1
- c. −0.5
- d. 0.5

**Correct answer:** d. 0.5

**Explanation:** The sigmoid is 1/(1 + exp(−z)), giving 1/2 when z = 0.

## Question 68 (1 mark)

A binary classifier predicts positive when its positive-class score exceeds a threshold. What generally happens if the threshold is lowered on a fixed evaluation dataset?

- a. The false positive rate must decrease
- b. Recall cannot decrease
- c. The number of predicted positives cannot decrease
- d. The false positive rate cannot decrease
- e. Specificity cannot increase

**Correct answers:** b, c, d, e

**Explanation:** Lowering the threshold includes additional cases; it cannot remove an existing positive prediction.

## Question 69 (1 mark)

Which statements about an ROC curve are true?

- a. A random ranking has expected AUC of about 0.5
- b. The horizontal axis is precision
- c. An AUC of 1 represents perfect ranking on the evaluated data
- d. It plots true positive rate against false positive rate as the threshold varies
- e. AUC must be maximised by setting the threshold to 0.5

**Correct answers:** a, c, d

**Explanation:** ROC assesses discrimination across thresholds rather than one fixed operating point.

## Question 70 (1 mark)

True or False: Standard PCA constructs new components from the original numerical features, rather than simply ranking original columns and keeping the highest-ranked ones.

- True
- False

**Correct answer:** True

**Explanation:** PCA creates linear combinations ordered by explained variance, without using class labels in standard PCA.

## Regression 2 — robust modelling, regularisation and feature selection

**Course sources:** [Regression2](https://setu-ai-engineering.github.io/ai26-y84v/topics/09-Regression2/index.html)

## Question 71 (1 mark)

Which statements about multicollinearity in a linear regression model are true?

- a. It is identical to heteroscedasticity
- b. It can be investigated using predictor correlations
- c. It can occur when predictors are strongly linearly related
- d. It can make individual coefficient estimates unstable
- e. It means the target must have a categorical data type

**Correct answers:** b, c, d

**Explanation:** Collinearity concerns relations among predictors, not the conditional variance of errors.

## Question 72 (1 mark)

A residual plot shows increasing noise variance at larger predictor values. Which approach may address unequal error variance when suitable weights can be estimated?

- a. Increasing k in KNN
- b. One-hot encoding the numeric target
- c. Using the confusion matrix as the loss function
- d. Weighted least squares

**Correct answer:** d. Weighted least squares

**Explanation:** Weighted least squares can downweight observations with greater error variance.

## Question 73 (1 mark)

Which statements about a logarithmic transformation of a strictly positive target are true?

- a. It can be directly applied to negative target values using the real logarithm
- b. It is guaranteed to remove all model bias
- c. Predictions on the log scale must be back-transformed appropriately if needed on the original scale
- d. It can sometimes reduce right skew or stabilise variance
- e. It always makes the original features uncorrelated

**Correct answers:** c, d

**Explanation:** Transformations can improve model behaviour but are not universal fixes.

## Question 74 (1 mark)

A regression model includes x₁, x₂ and x₁x₂. What does the product term represent?

- a. A residual
- b. An interaction between the two predictors
- c. A binary target
- d. A regularisation hyperparameter

**Correct answer:** b. An interaction between the two predictors

**Explanation:** An interaction allows the effect associated with one predictor to depend on the other.

## Question 75 (1 mark)

What is the basic idea of forward feature selection?

- a. Start with a small model and add candidate predictors according to a selection criterion
- b. Remove all continuous features before fitting
- c. Select features solely by their column index
- d. Fit every possible feature and keep them regardless of performance

**Correct answer:** a. Start with a small model and add candidate predictors according to a selection criterion

**Explanation:** Forward selection builds a model incrementally by considering additional terms.

## Question 76 (1 mark)

Which statements about ridge regression are true?

- a. Its defining property is setting many coefficients exactly to zero
- b. It is a density-based clustering method
- c. It can help stabilise models with correlated predictors
- d. The regularisation strength can be chosen using cross-validation
- e. It uses an L2-type penalty on coefficient magnitude

**Correct answers:** c, d, e

**Explanation:** Ridge shrinks coefficients, helping control instability and overfitting.

## Question 77 (1 mark)

Which statements about lasso regression are true?

- a. Its penalty is unaffected by λ
- b. It uses an L2 squared penalty rather than an L1 penalty
- c. It can shrink some fitted coefficients exactly to zero
- d. It requires all predictors to be independent
- e. It uses an L1 penalty on coefficient magnitude

**Correct answers:** c, e

**Explanation:** Lasso's penalty encourages sparse models and therefore can perform implicit feature selection.

## Question 78 (1 mark)

True or False: When the regularisation penalty weight λ is zero, the penalised least-squares objective reduces to the ordinary least-squares objective.

- True
- False

**Correct answer:** True

**Explanation:** The additional penalty contributes zero when λ = 0.

## Question 79 (1 mark)

What is a likely effect of making λ excessively large in a ridge or lasso model?

- a. The test data are automatically added to the training data
- b. All features necessarily acquire larger coefficients
- c. The model must achieve perfect test accuracy
- d. The model can underfit because excessive shrinkage increases bias

**Correct answer:** d. The model can underfit because excessive shrinkage increases bias

**Explanation:** Very strong regularisation can prevent the model from capturing important relationships.

## Question 80 (1 mark)

In the Credit Balance practical, suppose cross-validation produces mean validation MSEs of 125, 102, 110 and 145 for λ values 0.01, 0.1, 1 and 10 respectively. Which λ should be chosen if the sole selection rule is minimum mean validation MSE?

- a. 1
- b. 0.01
- c. 0.1
- d. 10

**Correct answer:** c. 0.1

**Explanation:** The smallest supplied validation MSE is 102, at λ = 0.1. These are illustrative values, not reported notebook outputs.

## Question 81 (1 mark)

Which statements about fitting a high-degree polynomial are true?

- a. A polynomial with many terms may fit random variation in training data
- b. Increasing degree is guaranteed to lower validation error
- c. A polynomial regression may be linear in coefficients even when nonlinear in x
- d. Regularisation can restrain the magnitude of fitted coefficients
- e. A model using x² cannot be linear in its fitted coefficients

**Correct answers:** a, c, d

**Explanation:** Polynomial features extend linear models, but flexibility must be controlled to avoid overfitting.

## Question 82 (1 mark)

Which statements about PCA for correlated numerical predictors are true?

- a. The first component always corresponds to the most predictive original feature
- b. Feature scaling can affect the resulting components
- c. Keeping fewer components can reduce dimensionality
- d. Standard PCA requires known target labels
- e. Principal components are mutually orthogonal directions

**Correct answers:** b, c, e

**Explanation:** PCA finds directions of variation; retained variation is not guaranteed to be predictive of a target.

## Classification 2 — decision trees and Naive Bayes

**Course sources:** [Classification2](https://setu-ai-engineering.github.io/ai26-y84v/topics/10-Classification2/index.html)

## Question 83 (1 mark)

Which statements about an ordinary axis-aligned classification decision tree are true?

- a. It must calculate distances to the k nearest training points
- b. Every leaf contains exactly one training observation
- c. Internal nodes test conditions on features
- d. A numerical split usually compares one feature with a threshold
- e. Leaves can represent predicted classes or class proportions

**Correct answers:** c, d, e

**Explanation:** Tree paths apply sequential feature tests and leaves represent subsets of data.

## Question 84 (1 mark)

Which split is preferable when training a classification tree using an impurity-reduction criterion?

- a. A split selected only because its threshold is zero
- b. A split that maximises the weighted impurity of the children
- c. A split that always uses the target as an input feature
- d. A split that gives the largest reduction in weighted child impurity relative to the parent

**Correct answer:** d. A split that gives the largest reduction in weighted child impurity relative to the parent

**Explanation:** A tree typically chooses the candidate split with the greatest impurity improvement.

## Question 85 (1 mark)

A classification tree node contains 50 class A and no class B observations. What is its entropy (in bits)?

- a. 50
- b. 1
- c. 0.5
- d. 0

**Correct answer:** d. 0

**Explanation:** A pure node has no class uncertainty; its entropy is zero.

## Question 86 (1 mark)

For a binary tree node with equal proportions of both classes, what is its Gini impurity, using 1 − Σpᵢ²?

- a. 0.25
- b. 1
- c. 0
- d. 0.5

**Correct answer:** d. 0.5

**Explanation:** Gini impurity is 1 − (0.5² + 0.5²) = 0.5.

## Question 87 (1 mark)

True or False: An unconstrained decision tree is guaranteed to generalise well if it classifies every training observation correctly.

- True
- False

**Correct answer:** False

**Explanation:** Perfect training accuracy can be a result of overfitting.

## Question 88 (1 mark)

Which statements about random forests are generally true?

- a. All trees are required to be identical
- b. Random selection of candidate features can reduce correlation between trees
- c. Aggregating diverse trees can reduce variance compared with a single unstable tree
- d. It is a form of k-means clustering
- e. A forest combines predictions from multiple trees

**Correct answers:** b, c, e

**Explanation:** Randomisation and aggregation are central to random forests.

## Question 89 (1 mark)

Which probability is the posterior probability of class C after observing features X?

- a. P(C given X)
- b. P(X)
- c. P(X given C)
- d. P(C) alone

**Correct answer:** a. P(C given X)

**Explanation:** The posterior updates the class probability using observed evidence.

## Question 90 (1 mark)

What is the defining independence assumption of Naive Bayes classification?

- a. The target is independent of every predictor
- b. The predictors must be mutually independent across the entire population
- c. Predictors are conditionally independent given the class
- d. All class prior probabilities must be equal

**Correct answer:** c. Predictors are conditionally independent given the class

**Explanation:** The assumption factorises feature likelihoods within each class.

## Question 91 (1 mark)

Two classes A and B have priors 0.4 and 0.6. For an observed feature x, likelihoods P(x given A) = 0.8 and P(x given B) = 0.2. Which class has the greater posterior probability?

- a. A because its unnormalised posterior score is 0.32 versus 0.12
- b. Both are equal
- c. B because its prior is greater
- d. It cannot be determined without knowing the name of the feature

**Correct answer:** a. A because its unnormalised posterior score is 0.32 versus 0.12

**Explanation:** Compare prior × likelihood; the common evidence denominator cancels.

## Question 92 (1 mark)

Which statements about Naive Bayes and Gaussian Naive Bayes are true?

- a. Gaussian Naive Bayes assumes that the target is normally distributed
- b. Naive Bayes needs a predefined number of clusters but no class labels
- c. An ordinary Naive Bayes classifier can be trained on labelled data
- d. Gaussian Naive Bayes commonly models continuous feature values within each class with normal distributions
- e. Naive Bayes combines class priors and feature likelihoods

**Correct answers:** c, d, e

**Explanation:** Gaussian likelihoods apply to features conditional on a class, not to the categorical class itself.

## Question 93 (1 mark)

A target takes ordered values poor, fair, good and excellent. Which statements are true?

- a. The class order is meaningless
- b. Predicting excellent instead of poor can be considered a more severe ordering error than predicting fair instead of poor
- c. The target is ordinal
- d. It is necessarily a continuous variable with equally spaced values
- e. An evaluation scheme may account for the ordering

**Correct answers:** b, c, e

**Explanation:** Ordinal labels have a meaningful order, although their numerical spacing need not be uniform.

## Clustering — distance, hierarchies, k-means, GMM and density

**Course sources:** [Clustering](https://setu-ai-engineering.github.io/ai26-y84v/topics/11-Clustering/index.html)

## Question 94 (1 mark)

Which statements about density-based clustering in the clustering practical are true?

- a. DBSCAN and HDBSCAN can identify groups without supplied class labels
- b. HDBSCAN requires the same fixed number of clusters as k-means
- c. The number of clusters in DBSCAN is set by a supervised target
- d. Cluster IDs automatically equal the original digit labels in NIST data
- e. Density-based clustering can identify noise observations

**Correct answers:** a, e

**Explanation:** DBSCAN and HDBSCAN use density structure; cluster identifiers need not match known classes.

## Question 95 (1 mark)

For points (2, 1) and (5, 5), what is their Manhattan distance?

- a. 7
- b. 25
- c. 1
- d. 5

**Correct answer:** a. 7

**Explanation:** The L1 distance is the sum of absolute coordinate differences: 3 + 4.

## Question 96 (1 mark)

Two observations have three unordered categorical attributes: (red, small, round) and (blue, small, round). What is their simple matching dissimilarity, defined as the proportion of attributes that differ?

- a. 2/3
- b. 1/3
- c. 0
- d. 3

**Correct answer:** b. 1/3

**Explanation:** Only the colour differs, so one of three attributes is a mismatch. Matching-based distances avoid imposing arbitrary numeric spacing on nominal values.

## Question 97 (1 mark)

What does agglomerative hierarchical clustering do initially?

- a. Randomly assigns all observations to k fixed centroids
- b. Starts with one cluster containing all observations and splits it
- c. Trains a classifier on known cluster labels
- d. Starts with each observation as its own cluster and progressively merges clusters

**Correct answer:** d. Starts with each observation as its own cluster and progressively merges clusters

**Explanation:** Agglomerative clustering is bottom-up; divisive clustering is top-down.

## Question 98 (1 mark)

In hierarchical clustering, which linkage definitions are correct?

- a. All linkage definitions necessarily produce the same dendrogram
- b. Average linkage uses an average of pairwise distances between clusters
- c. Complete linkage uses the maximum pairwise distance between clusters
- d. Single linkage uses the maximum pairwise distance
- e. Single linkage uses the minimum pairwise distance between clusters

**Correct answers:** b, c, e

**Explanation:** Linkage specifies how the distance between two groups is calculated.

## Question 99 (1 mark)

True or False: Cutting a standard agglomerative dendrogram at a higher merge-distance threshold generally results in fewer clusters or the same number, not more clusters.

- True
- False

**Correct answer:** True

**Explanation:** At higher thresholds more merges have been included.

## Question 100 (1 mark)

Which operations form the core of the standard k-means algorithm?

- a. Replace centroids with the most frequent class label
- b. Assign observations to their closest current centroid
- c. Repeat assignment and centroid updates until a stopping criterion is met
- d. Split a supervised target into training and test labels at each iteration
- e. Recalculate each centroid as the mean of its assigned observations

**Correct answers:** b, c, e

**Explanation:** K-means alternates assignment and update steps to reduce its objective.

## Question 101 (1 mark)

A k-means cluster contains (1, 3), (3, 5) and (5, 7). What is its centroid?

- a. (3, 5)
- b. (9, 15)
- c. (5, 7)
- d. (2, 4)

**Correct answer:** a. (3, 5)

**Explanation:** The centroid is the coordinatewise mean: (9/3, 15/3).

## Question 102 (1 mark)

Which statements about standard k-means are true?

- a. Different initial centroid positions can lead to different final solutions
- b. It assigns probabilities of membership in multiple clusters as its standard output
- c. Scaling numerical features can affect the resulting clusters
- d. It always finds the global optimum from a single initialisation
- e. It can be sensitive to outliers

**Correct answers:** a, c, e

**Explanation:** K-means optimises a local, distance-based objective with hard memberships.

## Question 103 (1 mark)

The optimal within-cluster sum of squares for k = 1, 2, 3, 4, 5 is 1000, 550, 210, 195, 185 respectively. Which k is the most plausible elbow?

- a. 1
- b. 2
- c. 3
- d. 5

**Correct answer:** c. 3

**Explanation:** The improvement drops sharply after three clusters, suggesting a reasonable trade-off.

## Question 104 (1 mark)

Which statements distinguish a Gaussian mixture model (GMM) from standard k-means?

- a. Standard k-means estimates full Gaussian covariance matrices for every cluster
- b. A GMM can produce probabilistic membership responsibilities
- c. A GMM requires the true class labels for fitting
- d. A GMM can model elliptical components with appropriate covariance settings
- e. Expectation-maximisation is commonly used to fit a GMM

**Correct answers:** b, d, e

**Explanation:** GMMs describe data as mixtures of probability distributions; k-means uses hard assignments and centroids.

## Question 105 (1 mark)

In expectation-maximisation for a Gaussian mixture model, which description is correct?

- a. The E-step estimates component responsibilities using current parameters
- b. The E-step deletes all uncertain observations
- c. The procedure is supervised by a supplied species label
- d. The M-step updates parameters using the estimated responsibilities
- e. The M-step fixes every component mean to zero

**Correct answers:** a, d

**Explanation:** EM alternates responsibility estimation and parameter updates.

## Question 106 (1 mark)

Which of the following statements about DBSCAN are true?

- a. It can label some observations as noise
- b. It uses a minimum-samples or minimum-neighbourhood-size parameter
- c. It is limited to spherical clusters
- d. It requires k to be fixed in advance
- e. It uses a neighbourhood-distance parameter, commonly called eps

**Correct answers:** a, b, e

**Explanation:** DBSCAN identifies density-connected regions and can leave isolated observations unassigned.

## Question 107 (1 mark)

A DBSCAN point is not a core point, but lies within the eps-neighbourhood of a core point. What is it normally called?

- a. Noise point
- b. Principal component
- c. Centroid
- d. Border point

**Correct answer:** d. Border point

**Explanation:** A border point is reachable from a core point but does not itself meet the core density requirement.

## Question 108 (1 mark)

Which statements about silhouette scores are true?

- a. A negative score always means a perfect clustering
- b. They require the ground-truth class label of every observation
- c. A score near +1 indicates a well-separated assignment for that observation
- d. They compare cohesion within a cluster with separation from nearby clusters
- e. Scores near zero can indicate overlapping or boundary observations

**Correct answers:** c, d, e

**Explanation:** Silhouette scores range from −1 to +1 and assess relative within- and between-cluster distances.

