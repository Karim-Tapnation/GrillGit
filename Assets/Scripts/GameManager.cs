using DG.Tweening;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GameManager : MonoBehaviour
{
    public static GameManager instance;

    public List<GrillPlacement> Placements;

    public GameObject FoodPrefab;
    public Transform PivotLeft, PivotRigth, PivotMid, PivotMaxRigth;
    public List<Sprite> MeatFoodSprites,GreenFoodSprites,MixFoodSprites;
    public List<Sprite> ChoosenSprite;

    public Transform Belt;
    public float BeltSpeed = 0.4f;
    public float FoodSpeed = 0.4f;

    [LunaPlaygroundField("Show BG For Testing", 0, "end card")]
    public bool UseGreenFood;

    public bool UseMeetFood;

    public bool GameOver;
    public Animation PanelWin;
    public Animation PlayButton;
    public GameObject HandMotion;
    public Sprite FirstSprite;
    public void Awake()
    {
        instance = this;
    }

    public void Start()
    {
        Init();
    }


    public void Update()
    {
        if(GameOver)
            return;
        Belt.Translate(Vector2.up*Time.deltaTime*BeltSpeed);
        PivotLeft.Translate(Vector2.down*Time.deltaTime* FoodSpeed);
        PivotRigth.Translate(Vector2.down * Time.deltaTime* FoodSpeed);
        PivotMid.Translate(Vector2.down * Time.deltaTime* FoodSpeed);
        PivotMaxRigth.Translate(Vector2.down * Time.deltaTime* FoodSpeed);
        if (Belt.transform.position.y >= 51)
            GameOverEvent();
    }

    public void LinkButton()
    {
    }
    public void GameOverEvent()
    {
        if(GameOver)
            return ;
        GameOver = true;
        PanelWin.Play();
        PlayButton.Stop();
        EndCardController.Instance.OpenEndCard();
    }
    public GrillPlacement FoundPlacement(Food food)
    {
        GrillPlacement placement = Placements.Find(g => g.MyImage.sprite == food.MySprite.sprite && g.Active && g.IsVisibleFromCamera(Camera.main));
        if (placement != null)
        {
            return placement;
        }

        return null;
    }

    public void Init()
    {
        for(int i = 0; i <= 100; i++)
        {
            CreateFood(PivotMid, i);
            CreateFood(PivotLeft, i);
            CreateFood(PivotRigth, i,true);
            CreateFood(PivotMaxRigth, i);
        }

        foreach(GrillPlacement placement in Placements)
        {
            placement.Init(GetRandomPlacementSprite());
        }
        Placements[0].Init(FirstSprite);
    }

    public void CreateFood(Transform pivot,int i,bool showHand=false)
    {
        Vector3 pos = new Vector3(pivot.position.x, pivot.position.y + i * 1.5f, 0);
        GameObject food = Instantiate(FoodPrefab,pos,Quaternion.identity);
        food.transform.parent = pivot;
        if (UseMeetFood)
        {
            food.GetComponent<Food>().Init(GetRandomMeatSprite());
        }
        else
        {
            if (UseGreenFood)
            {
                food.GetComponent<Food>().Init(GetRandomGreenSprite());
            }
            else
            {
                food.GetComponent<Food>().Init(GetRandomMixedSprite());
            }
        }
        if (showHand && i==3)
        {
            HandMotion.transform.SetParent(food.transform);
            HandMotion.transform.localPosition=Vector3.zero;
            HandMotion.SetActive(true);
            FirstSprite = food.GetComponent<Food>().MySprite.sprite;
        }
    }

    public void MoveAllFood(Transform pivot,int index)
    {
     
        for (int i = index; i < pivot.childCount; i++)
        {
            try
            {
                float newY = pivot.GetChild(i).position.y - 1.5f;

                pivot.GetChild(i).DOMoveY(newY, 0.3f);
            }
            catch (System.Exception e)
            {
                Debug.LogError(i);
            }

        }
    }
    private int lastIndexMeat = -1;

    Sprite GetRandomMeatSprite()
    {
        int newIndex;
        do
        {
            newIndex = Random.Range(0, MeatFoodSprites.Count);
        }
        while (newIndex == lastIndexMeat);

        lastIndexMeat = newIndex;

        Sprite selected = MeatFoodSprites[newIndex];

        if(!ChoosenSprite.Contains(selected)&& ChoosenSprite.Count<Placements.Count)
             ChoosenSprite.Add(selected);

        return selected;
    }

    Sprite GetRandomGreenSprite()
    {
        int newIndex;
        do
        {
            newIndex = Random.Range(0, GreenFoodSprites.Count);
        }
        while (newIndex == lastIndexMeat);

        lastIndexMeat = newIndex;

        Sprite selected = GreenFoodSprites[newIndex];

        if (!ChoosenSprite.Contains(selected) && ChoosenSprite.Count < Placements.Count)
            ChoosenSprite.Add(selected);

        return selected;
    }

    Sprite GetRandomMixedSprite()
    {
        int newIndex;
        do
        {
            newIndex = Random.Range(0, MixFoodSprites.Count);
        }
        while (newIndex == lastIndexMeat);

        lastIndexMeat = newIndex;

        Sprite selected = MixFoodSprites[newIndex];

        if (!ChoosenSprite.Contains(selected) && ChoosenSprite.Count < Placements.Count)
            ChoosenSprite.Add(selected);

        return selected;
    }


    private int lastIndexPlacement = -1;

    Sprite GetRandomPlacementSprite()
    {  
        int newIndex;
        do
        {
            newIndex = Random.Range(0, ChoosenSprite.Count);
        }
        while (newIndex == lastIndexPlacement);

        lastIndexPlacement = newIndex;

        Sprite selected = ChoosenSprite[newIndex];

        return selected;
    }
}
